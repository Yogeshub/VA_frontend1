import React, { useEffect } from "react";

export default function Toast({ message, onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  if (!message) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        backgroundColor: "#333333",
        color: "#ffe600",
        padding: "12px 20px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.6)",
        fontWeight: "bold",
        zIndex: 1000,
        maxWidth: "300px",
      }}
    >
      {message}
    </div>
  );
}
