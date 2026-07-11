import { useEffect, useState } from "react";

import "./ChatMemory.css";

import {
  FaBroom,
  FaComments,
  FaSave,
  FaSyncAlt
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
  clearChatMemory,
  getChatHistory,
  getChatMemory,
  saveChatMemory,
  summarizeChatMemory
} from "../../services/aiApi";

function ChatMemory() {

  const [sessionId, setSessionId] = useState("default");

  const [memory, setMemory] = useState(null);

  const [history, setHistory] = useState([]);

  const [role, setRole] = useState("user");

  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const loadMemory = async () => {

    try {

      setLoading(true);

      setError("");

      const params = {

        sessionId: sessionId.trim() || "default"

      };

      const [memoryResponse, historyResponse] = await Promise.all([

        getChatMemory(params),

        getChatHistory(params)

      ]);

      setMemory(memoryResponse.memory);

      setHistory(historyResponse.history || []);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to load chat memory."

      );

    }

    finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    loadMemory();

  }, []);

  const handleSave = async (event) => {

    event.preventDefault();

    if (!content.trim()) {

      setError("Message content is required.");

      return;

    }

    try {

      setSaving(true);

      setError("");

      const response = await saveChatMemory({

        sessionId: sessionId.trim() || "default",

        role,

        content: content.trim()

      });

      setMemory(response.memory);

      setHistory(response.memory?.messages || []);

      setContent("");

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to save chat message."

      );

    }

    finally {

      setSaving(false);

    }

  };

  const handleSummary = async () => {

    try {

      setSaving(true);

      setError("");

      const response = await summarizeChatMemory({

        sessionId: sessionId.trim() || "default"

      });

      setMemory(response.memory);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to update chat summary."

      );

    }

    finally {

      setSaving(false);

    }

  };

  const handleClear = async () => {

    try {

      setSaving(true);

      setError("");

      const response = await clearChatMemory({

        sessionId: sessionId.trim() || "default"

      });

      setMemory(response.memory);

      setHistory([]);

    }

    catch (apiError) {

      setError(

        apiError.response?.data?.message ||

        apiError.message ||

        "Unable to clear chat memory."

      );

    }

    finally {

      setSaving(false);

    }

  };

  return (
    <>
      <Navbar />

      <main className="chat-memory-page">

        <section className="chat-memory-hero">

          <span>
            AI Chat Memory
          </span>

          <h1>
            Keep shopping conversations connected
          </h1>

          <div className="chat-memory-actions">

            <button type="button" onClick={loadMemory} disabled={loading || saving}>
              <FaSyncAlt /> Load
            </button>

            <button type="button" onClick={handleSummary} disabled={saving}>
              <FaSave /> Summary
            </button>

            <button type="button" onClick={handleClear} disabled={saving}>
              <FaBroom /> Clear
            </button>

          </div>

        </section>

        {error && (

          <section className="chat-memory-state chat-memory-error">
            {error}
          </section>

        )}

        <section className="chat-memory-session">

          <label>
            Session ID
          </label>

          <input
            type="text"
            value={sessionId}
            onChange={(event) => setSessionId(event.target.value)}
          />

        </section>

        {loading && (

          <section className="chat-memory-state">
            Loading chat memory...
          </section>

        )}

        {!loading && (

          <>
            <section className="chat-memory-summary">

              <FaComments />

              <div>

                <h2>
                  {memory?.title || "Shopping Chat"}
                </h2>

                <p>
                  {memory?.summary || "No chat summary available yet."}
                </p>

              </div>

            </section>

            <form className="chat-memory-form" onSubmit={handleSave}>

              <select value={role} onChange={(event) => setRole(event.target.value)}>
                <option value="user">user</option>
                <option value="assistant">assistant</option>
              </select>

              <textarea
                placeholder="Write a chat message to save in memory"
                value={content}
                onChange={(event) => setContent(event.target.value)}
              />

              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Message"}
              </button>

            </form>

            <section className="chat-memory-history">

              <h2>
                Chat History
              </h2>

              {history.length === 0 && (

                <div className="chat-memory-state">
                  No messages saved yet.
                </div>

              )}

              {history.map((message, index) => (

                <article className={`chat-memory-message ${message.role}`} key={`${message.createdAt}-${index}`}>

                  <strong>
                    {message.role}
                  </strong>

                  <p>
                    {message.content}
                  </p>

                </article>

              ))}

            </section>
          </>

        )}

      </main>

      <Footer />
    </>
  );
}

export default ChatMemory;
