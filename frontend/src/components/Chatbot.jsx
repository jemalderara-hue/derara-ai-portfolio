
import { useState } from "react";
import "./Chatbot.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm Derara's AI assistant. Ask me about his education, skills, projects, or professional interests.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const question = input.trim();

    if (!question || isLoading) return;

    // Add the visitor's question and an assistant placeholder.
    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
      { role: "assistant", text: "Thinking..." },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      // Connect to the Groq-powered streaming endpoint.
      const response = await fetch(
        `${API_BASE_URL}/chat/stream`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prompt: question }),
        }
      );

      if (!response.ok) {
        throw new Error("The AI service could not process your request.");
      }

      if (!response.body) {
        throw new Error("Streaming is not supported.");
      }

      // Read the response progressively.
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let accumulatedText = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        accumulatedText += decoder.decode(value, {
          stream: true,
        });

        // Update the assistant's message as chunks arrive.
        setMessages((previous) => {
          const updated = [...previous];
          const lastIndex = updated.length - 1;

          updated[lastIndex] = {
            ...updated[lastIndex],
            text: accumulatedText,
          };

          return updated;
        });
      }

      // Decode any remaining buffered characters.
      accumulatedText += decoder.decode();

      setMessages((previous) => {
        const updated = [...previous];
        const lastIndex = updated.length - 1;

        updated[lastIndex] = {
          ...updated[lastIndex],
          text: accumulatedText,
        };

        return updated;
      });

    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((previous) => {
        const updated = [...previous];
        const lastIndex = updated.length - 1;

        updated[lastIndex] = {
          ...updated[lastIndex],
          text: "Sorry, I cannot connect to the AI service right now. Please try again.",
        };

        return updated;
      });

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="chatbot-container">

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? "×" : "Chatbot"}
      </button>

      {isOpen && (
        <div className="chatbot-window">

          <div className="chatbot-header">
            <div>
              <h3>Derara AI Assistant</h3>
              <p>Ask me anything about Derara</p>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.role}`}
              >
                {message.text}
              </div>
            ))}

          </div>

          <form
            className="chatbot-input-area"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question..."
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? "Sending..." : "Send"}
            </button>
          </form>

        </div>
      )}
    </div>
  );
}

export default Chatbot;
