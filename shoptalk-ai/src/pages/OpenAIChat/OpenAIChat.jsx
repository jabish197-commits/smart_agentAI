import { useState } from "react";

import "./OpenAIChat.css";

import {
  FaPaperPlane,
  FaRobot
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { askOpenAI } from "../../services/aiApi";

function OpenAIChat() {

  const [formData, setFormData] = useState({

    prompt: "",

    model: "",

    temperature: 0.4,

    maxOutputTokens: 800,

    mode: "text"

  });

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]: event.target.value

    });

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (!formData.prompt.trim()) {

      setError("Prompt is required.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const payload = {

        prompt: formData.prompt.trim(),

        model: formData.model || undefined,

        temperature: Number(formData.temperature),

        maxOutputTokens: Number(formData.maxOutputTokens),

        mode: formData.mode

      };

      const response = await askOpenAI(payload);

      setMessages([

        ...messages,

        {

          role: "user",

          content: formData.prompt

        },

        {

          role: "assistant",

          content: response.aiResponse

        }

      ]);

      setFormData({

        ...formData,

        prompt: ""

      });

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to get OpenAI response."

      );

    }

    finally {

      setLoading(false);

    }

  };

  const formatContent = (content) => {

    if (typeof content === "string") {

      return content;

    }

    return JSON.stringify(content, null, 2);

  };

  return (
    <>
      <Navbar />

      <main className="openai-chat-page">

        <section className="openai-chat-hero">

          <span>
            OpenAI Assistant
          </span>

          <h1>
            Ask the shopping AI anything
          </h1>

          <p>
            Use your backend OpenAI integration for product copy, shopping
            guidance, structured JSON, and assistant responses.
          </p>

        </section>

        {error && (

          <section className="openai-chat-state openai-chat-error">
            {error}
          </section>

        )}

        <section className="openai-chat-layout">

          <form className="openai-chat-form" onSubmit={handleSubmit}>

            <textarea
              name="prompt"
              placeholder="Ask about products, recommendations, reviews, pricing, or shopping strategy"
              value={formData.prompt}
              onChange={handleChange}
            />

            <div className="openai-chat-controls">

              <select name="mode" value={formData.mode} onChange={handleChange}>
                <option value="text">Text</option>
                <option value="json">JSON</option>
              </select>

              <input
                name="model"
                placeholder="Model optional"
                value={formData.model}
                onChange={handleChange}
              />

              <input
                name="temperature"
                type="number"
                min="0"
                max="2"
                step="0.1"
                value={formData.temperature}
                onChange={handleChange}
              />

              <input
                name="maxOutputTokens"
                type="number"
                min="100"
                max="4000"
                value={formData.maxOutputTokens}
                onChange={handleChange}
              />

            </div>

            <button type="submit" disabled={loading}>
              <FaPaperPlane /> {loading ? "Asking..." : "Ask OpenAI"}
            </button>

          </form>

          <section className="openai-chat-messages">

            {messages.length === 0 && (

              <div className="openai-chat-empty">
                <FaRobot />
                <p>No messages yet.</p>
              </div>

            )}

            {messages.map((message, index) => (

              <article className={`openai-chat-message ${message.role}`} key={`${message.role}-${index}`}>

                <strong>
                  {message.role}
                </strong>

                <pre>
                  {formatContent(message.content)}
                </pre>

              </article>

            ))}

          </section>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default OpenAIChat;
