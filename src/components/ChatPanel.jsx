// import React, { useState, useRef, useEffect } from "react";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import axios from "axios";
//
// export default function ChatPanel({ context }) {
//   const [sessionId] = useState(crypto.randomUUID());
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [isStreaming, setIsStreaming] = useState(false);
//   const messagesEndRef = useRef(null);
//
//   const systemPrompt = `You are a helpful financial assistant.
//   Always return your answers in structured Markdown:
//   - Use headings for each section
//   - Use bullet points for lists
//   - Use numbered steps where appropriate
//   Do not respond in plain paragraphs.`;
//
//   // Scroll to bottom whenever messages update
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);
//
//   const sendMessage = async () => {
//     if (!input.trim()) return;
//
//     const userMessage = input;
//     setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
//     setInput("");
//     setIsStreaming(true);
//
//     let assistantText = "";
//
//     try {
//       const res = await fetch("http://127.0.0.1:8001/api/chat/stream", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           session_id: sessionId,
//           message: userMessage,
//           context,
//           system_prompt: systemPrompt,
//         }),
//       });
//
//       const reader = res.body.getReader();
//       const decoder = new TextDecoder();
//
//       while (true) {
//         const { value, done } = await reader.read();
//         if (done) break;
//         const chunk = decoder.decode(value);
//         assistantText += chunk;
//
//         setMessages((prev) => {
//           const copy = [...prev];
//           if (copy[copy.length - 1]?.role === "assistant") {
//             copy[copy.length - 1].text = assistantText;
//           } else {
//             copy.push({ role: "assistant", text: assistantText });
//           }
//           return copy;
//         });
//       }
//     } catch (err) {
//       console.error("Error streaming AI response:", err);
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", text: "⚠️ Failed to get AI response." },
//       ]);
//     } finally {
//       setIsStreaming(false);
//     }
//   };
//
//   const resetChat = async () => {
//     try {
//       await axios.post(`http://127.0.0.1:8001/api/chat/reset/${sessionId}`);
//       setMessages([]);
//     } catch (err) {
//       console.error("Error resetting chat session:", err);
//     }
//   };
//
//   return (
//     <div className="bg-white rounded-2xl shadow p-6 mt-6">
//       <h2 className="text-xl font-semibold mb-4 text-indigo-700">
//         💬 Ask AI (Context-Aware)
//       </h2>
//
//       <div className="border rounded-lg p-3 h-64 overflow-y-auto mb-3 bg-gray-50">
//         {messages.map((m, i) => (
//           <div key={i} className="mb-3">
//             <strong>{m.role === "user" ? "You" : "AI"}:</strong>
//             <div className="mt-1">
//               {m.role === "assistant" ? (
//                 <ReactMarkdown remarkPlugins={[remarkGfm]}>
//                   {m.text}
//                 </ReactMarkdown>
//               ) : (
//                 m.text
//               )}
//             </div>
//           </div>
//         ))}
//         <div ref={messagesEndRef} />
//       </div>
//
//       <div className="flex gap-2">
//         <input
//           className="flex-1 border rounded-lg px-3 py-2"
//           placeholder="Ask about KPI variance, risks, trends..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter" && !e.shiftKey) {
//               e.preventDefault();
//               sendMessage();
//             }
//           }}
//         />
//         <button
//           onClick={sendMessage}
//           className={`bg-indigo-600 text-white px-4 py-2 rounded-lg ${
//             isStreaming ? "opacity-60 cursor-not-allowed" : ""
//           }`}
//           disabled={isStreaming}
//         >
//           {isStreaming ? "Streaming..." : "Send"}
//         </button>
//         <button
//           onClick={resetChat}
//           className="bg-gray-400 text-white px-3 py-2 rounded-lg"
//         >
//           Reset
//         </button>
//       </div>
//     </div>
//   );
// }

import React, { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import axios from "axios";

export default function ChatPanel({ context }) {
  const [sessionId] = useState(crypto.randomUUID());
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef(null);

  const systemPrompt = `You are a helpful financial assistant.
Always return your answers in structured Markdown:
- Use headings for each section
- Use bullet points for lists
- Use numbered steps where appropriate
Do not respond in plain paragraphs.`;

  // Scroll to bottom whenever messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setInput("");
    setIsStreaming(true);

    let assistantText = "";

    try {
      const res = await fetch("http://127.0.0.1:8001/api/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          message: userMessage,
          context,
          system_prompt: systemPrompt,
        }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        assistantText += chunk;

        setMessages((prev) => {
          const copy = [...prev];
          if (copy[copy.length - 1]?.role === "assistant") {
            copy[copy.length - 1].text = assistantText;
          } else {
            copy.push({ role: "assistant", text: assistantText });
          }
          return copy;
        });
      }
    } catch (err) {
      console.error("Error streaming AI response:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "⚠️ Failed to get AI response." },
      ]);
    } finally {
      setIsStreaming(false);
    }
  };

  const resetChat = async () => {
    try {
      await axios.post(`http://127.0.0.1:8001/api/chat/reset/${sessionId}`);
      setMessages([]);
    } catch (err) {
      console.error("Error resetting chat session:", err);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#1F2937", // dark grey background
        borderRadius: "16px",
        padding: "24px",
        marginTop: "24px",
        color: "#FFD700", // default text color yellow
      }}
    >
      <h2
        style={{
          fontSize: "1.25rem",
          fontWeight: 600,
          marginBottom: "16px",
          color: "#FFD700",
        }}
      >
        💬 Ask AI (Context-Aware)
      </h2>

      <div
        style={{
          border: "1px solid #374151",
          borderRadius: "8px",
          padding: "12px",
          height: "256px",
          overflowY: "auto",
          marginBottom: "12px",
          backgroundColor: "#111827", // slightly darker grey for chat panel
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              marginBottom: "12px",
              display: "flex",
              flexDirection: "column",
              alignItems: m.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <strong style={{ marginBottom: "4px" }}>
              {m.role === "user" ? "You" : "AI"}:
            </strong>
            <div
              style={{
                backgroundColor:
                  m.role === "assistant" ? "#FFD700" : "#2563EB", // AI: yellow, User: blue
                color: m.role === "assistant" ? "#1F2937" : "#FFFFFF", // AI text dark, User text white
                padding: "8px 12px",
                borderRadius: "12px",
                maxWidth: "70%",
                wordBreak: "break-word",
                boxShadow:
                  m.role === "assistant"
                    ? "0 2px 6px rgba(0,0,0,0.3)" // AI bubble shadow
                    : "0 2px 6px rgba(0,0,0,0.15)", // User bubble shadow
              }}
            >
              {m.role === "assistant" ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {m.text}
                </ReactMarkdown>
              ) : (
                m.text
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <input
          style={{
            flex: 1,
            borderRadius: "8px",
            padding: "8px 12px",
            border: "1px solid #374151",
            backgroundColor: "#111827",
            color: "#FFD700",
          }}
          placeholder="Ask about KPI variance, risks, trends..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <button
          onClick={sendMessage}
          disabled={isStreaming}
          style={{
            backgroundColor: "#2563EB",
            color: "#FFFFFF",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: isStreaming ? "not-allowed" : "pointer",
            opacity: isStreaming ? 0.6 : 1,
          }}
        >
          {isStreaming ? "Streaming..." : "Send"}
        </button>
        <button
          onClick={resetChat}
          style={{
            backgroundColor: "#6B7280",
            color: "#FFFFFF",
            padding: "8px 12px",
            borderRadius: "8px",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
