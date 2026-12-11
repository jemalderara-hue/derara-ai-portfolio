
import json
import time
from collections.abc import AsyncIterator

import httpx

from app.core.config import settings


GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_TIMEOUT = httpx.Timeout(
    connect=15.0,
    read=120.0,
    write=30.0,
    pool=15.0,
)

def build_payload(prompt: str, stream: bool = False) -> dict:
    """Build a chat-completion request for Groq."""

    return {
        "model": settings.groq_model,
        "messages": [
            {
                "role": "user",
                "content": prompt,
            }
        ],
        "temperature": 0.3,
        "stream": stream,
    }


def build_headers() -> dict:
    """Build authenticated Groq API request headers."""

    return {
        "Authorization": f"Bearer {settings.groq_api_key}",
        "Content-Type": "application/json",
    }
def handle_groq_error(response: httpx.Response) -> None:
    """Raise a meaningful error for unsuccessful Groq responses."""

    if response.is_success:
        return

    if response.status_code == 401:
        raise RuntimeError("Groq authentication failed. Check the API key.")

    if response.status_code == 429:
        raise RuntimeError("Groq rate limit exceeded. Please try again later.")

    if response.status_code >= 500:
        raise RuntimeError("Groq service is temporarily unavailable.")

    raise RuntimeError(
        f"Groq API request failed with status {response.status_code}."
    )

async def generate_response(prompt: str) -> str:
    """Generate a complete response using Groq."""

    payload = build_payload(prompt)

    start_time = time.perf_counter()

    async with httpx.AsyncClient(timeout=GROQ_TIMEOUT) as client:
        response = await client.post(
            GROQ_API_URL,
            headers=build_headers(),
            json=payload,
        )

        handle_groq_error(response)

        result = response.json()

    elapsed_time = time.perf_counter() - start_time

    print(f"Groq generation time: {elapsed_time:.2f} seconds")

    return result["choices"][0]["message"]["content"]


async def generate_response_stream(
    prompt: str,
) -> AsyncIterator[str]:
    """Generate a progressively streamed response using Groq."""

    payload = build_payload(prompt, stream=True)

    async with httpx.AsyncClient(timeout=GROQ_TIMEOUT) as client:

        async with client.stream(
            "POST",
            GROQ_API_URL,
            headers=build_headers(),
            json=payload,
        ) as response:

            handle_groq_error(response)

            async for line in response.aiter_lines():

                if not line or not line.startswith("data:"):
                    continue

                data_text = line[len("data:"):].strip()

                if data_text == "[DONE]":
                    break

                data = json.loads(data_text)

                if data.get("error"):
                    raise RuntimeError(str(data["error"]))

                choices = data.get("choices", [])

                if not choices:
                    continue

                delta = choices[0].get("delta", {})
                text_chunk = delta.get("content")

                if text_chunk:
                    yield text_chunk
