
import re
from collections import Counter
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[3]
KNOWLEDGE_DIR = PROJECT_ROOT / "docs"


STOP_WORDS = {
    "the", "is", "a", "an", "and", "or", "of",
    "to", "in", "for", "what", "who", "how",
    "does", "do", "about", "me", "my", "his",
    "he", "i", "am", "are", "was", "with",
    "has", "have", "had", "at", "on", "from",
}


def tokenize(text: str) -> list[str]:
    """Convert text into normalized lowercase words."""

    words = re.findall(r"\b[a-z0-9]+\b", text.lower())

    return [
        word[:-1] if len(word) > 4 and word.endswith("s") else word
        for word in words
    ]


def load_knowledge_units() -> list[dict]:
    """Load knowledge as complete, meaningful sections."""

    units = []

    for file_path in KNOWLEDGE_DIR.glob("*.txt"):

        content = file_path.read_text(encoding="utf-8").strip()

        if not content:
            continue

        # Keep each project together, including its status,
        # description, technologies, and achievement.
        if file_path.name == "projects.txt":
            sections = re.split(
                r"(?=^PROJECT\s+\d+:)",
                content,
                flags=re.MULTILINE,
            )
        else:
            # Keep other knowledge documents together.
            sections = [content]

        for section in sections:

            section = section.strip()

            if section:
                units.append({
                    "filename": file_path.name,
                    "content": section,
                })

    return units


def retrieve_knowledge(
    query: str,
    top_k: int = 6,
    max_context_chars: int = 5000,
) -> str:
    """Retrieve relevant complete knowledge sections."""

    query_words = set(tokenize(query)) - STOP_WORDS

    if not query_words:
        return "No relevant knowledge found."

    units = load_knowledge_units()
    results = []

    for unit in units:

        words = Counter(tokenize(unit["content"]))

        # Give more importance to terms that appear in the query.
        score = sum(words[word] for word in query_words)

        if score > 0:
            results.append({
                **unit,
                "score": score,
            })

    # Detect project-status questions.
    requested_status = None

    if "project" in query_words and "completed" in query_words:
        requested_status = "completed"

    elif "project" in query_words and "development" in query_words:
        requested_status = "under development"

    # Filter project results by their explicitly stated status.
    if requested_status:
        results = [
            item for item in results
            if item["filename"] == "projects.txt"
            and re.search(
                rf"(?im)^Status:\s*.*{re.escape(requested_status)}",
                item["content"],
            )
        ]
    if not results:
        return "No relevant knowledge found."

    # Rank the sections by relevance.
    results.sort(
        key=lambda item: item["score"],
        reverse=True,
    )

    # Remove weak matches relative to the strongest result.
    highest_score = results[0]["score"]
    minimum_score = max(1, highest_score * 0.4)

    selected = [
        item for item in results
        if item["score"] >= minimum_score
    ][:top_k]

    context = []
    total_chars = 0

    for item in selected:

        section = (
            f"Source: {item['filename']}\n"
            f"{item['content']}"
        )

        if total_chars + len(section) > max_context_chars:
            continue

        context.append(section)
        total_chars += len(section)

    if not context:
        return "No relevant knowledge found."

    print(
        f"Retrieved {len(context)} sections "
        f"({total_chars} characters)."
    )

    return "\n\n---\n\n".join(context)
