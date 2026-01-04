import React, { useState } from "react";
import ChatPanel from "./ChatPanel";
import '../styles/theme.css';

export default function FloatingChat({ context }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-96 max-w-[90vw] z-50">
          <div className="chat-window">
            <button
              onClick={() => setOpen(false)}
              className="chat-close-btn"
              title="Close Chat"
            >
              ✕
            </button>
            <ChatPanel context={context} />
          </div>
        </div>
      )}

      {/* Floating Bubble */}
      <button
        onClick={() => setOpen(!open)}
        title="Ask AI"
        className="chat-bubble-btn"
      >
        💬
      </button>
    </>
  );
}
