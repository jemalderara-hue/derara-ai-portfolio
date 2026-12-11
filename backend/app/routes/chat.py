
import json
import httpx

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from app.services.groq_service import (
    generate_response,
    generate_response_stream,
)

from app.services.knowledge_service import retrieve_knowledge


router = APIRouter()


class ChatRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=4000)


def build_augmented_prompt(question: str, context: str) -> str:
    """Build a grounded prompt using retrieved knowledge."""

    return f"""
You are Derara Jemal's personal AI portfolio assistant.

Answer the user's question using ONLY the information
explicitly stated in the KNOWLEDGE CONTEXT.

STRICT RULES:

1. Never invent facts, personal information, achievements,
   experiences, plans, or decisions about Derara.

2. Never make assumptions or draw conclusions about Derara
   from his education, skills, interests, or career goals.

3. Do not use general knowledge to fill gaps in information
   about Derara.

4. If the context does not explicitly answer the question,
   respond exactly:
   "I don't have that information in my knowledge base."

5. Clearly distinguish completed projects from projects
   that are still under development.

6. Do not describe planned or intended services as previous
   paid client work.

7. Keep answers concise, accurate, and professional.

KNOWLEDGE CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:
"""


@router.post("/chat")
async def chat(request: ChatRequest):
    context = retrieve_knowledge(request.prompt)

    if context.strip() == "No relevant knowledge found.":
        return {
            "question": request.prompt,
            "answer": "I don't have that information in my knowledge base.",
        }

    augmented_prompt = build_augmented_prompt(
        request.prompt,
        context,
    )

    try:
        answer = await generate_response(augmented_prompt)

        return {
            "question": request.prompt,
            "answer": answer.strip(),
        }

    except httpx.TimeoutException as exc:
        raise HTTPException(
            status_code=504,
            detail="The AI service timed out. Please try again.",
        ) from exc

    except httpx.NetworkError as exc:
        raise HTTPException(
            status_code=503,
            detail="Cannot connect to the AI service. Check your internet connection.",
        ) from exc

    except (
        RuntimeError,
        httpx.HTTPError,
        json.JSONDecodeError,
    ) as exc:
        print(f"Groq API error: {exc}")

        raise HTTPException(
            status_code=502,
            detail="The AI service returned an error. Please try again later.",
        ) from exc


@router.post("/chat/stream")
async def chat_stream(request: ChatRequest):
    context = retrieve_knowledge(request.prompt)

    if context.strip() == "No relevant knowledge found.":

        async def no_knowledge():
            yield "I don't have that information in my knowledge base."

        return StreamingResponse(
            no_knowledge(),
            media_type="text/plain",
        )

    augmented_prompt = build_augmented_prompt(
        request.prompt,
        context,
    )

    async def stream_answer():
        try:
            async for chunk in generate_response_stream(
                augmented_prompt
            ):
                yield chunk

        except httpx.TimeoutException as exc:
            print(f"Groq timeout: {exc}")
            yield "\n\n[The AI service timed out. Please try again.]"

        except httpx.NetworkError as exc:
            print(f"Groq network error: {exc}")
            yield "\n\n[Cannot connect to the AI service. Check your internet connection.]"

        except (
            RuntimeError,
            httpx.HTTPError,
            json.JSONDecodeError,
        ) as exc:
            print(f"Groq API error: {exc}")
            yield "\n\n[The AI service returned an error. Please try again later.]"

    return StreamingResponse(
        stream_answer(),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "X-Content-Type-Options": "nosniff",
        },
    )
