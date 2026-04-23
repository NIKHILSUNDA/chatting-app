import { useEffect, useRef, useState } from "react";
import socket from "../socket";
import Message from "./Message";
import Sidebar from "./Sidebar";
import { getUser } from "../utils/auth";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [receiver, setReceiver] = useState(null);

  const chatRef = useRef(null);

  const params = new URLSearchParams(window.location.search);
  const urlUserId = params.get("user");

  const userId =
    urlUserId ||
    getUser()?.user?._id ||
    "69ea68242a01e50211b1b2fd";

  // 🔌 join socket
  useEffect(() => {
    if (!userId) return;

    socket.emit("join", userId);

    socket.on("receiveMessage", (msg) => {
      if (!msg) return;

      setMessages((prev) => {
        const exists = prev.some(
          (m) =>
            m._id === msg._id ||
            (m.content === msg.content &&
              String(m.sender) === String(msg.sender) &&
              String(m.receiver) === String(msg.receiver))
        );

        if (exists) return prev;
        return [...prev, msg];
      });
    });

    return () => socket.off("receiveMessage");
  }, [userId]);

  // 🔽 auto scroll
  useEffect(() => {
    chatRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 📤 send message (FIXED)
  const sendMessage = () => {
    if (!message.trim()) return;

    if (!receiver) {
      alert("Select user first ❌");
      return;
    }

    if (receiver._id === userId) {
      alert("Cannot message yourself ❌");
      return;
    }

    socket.emit("sendMessage", {
      sender: userId,
      receiver: receiver._id, // ✅ FIXED
      content: message,
    });

    setMessage("");
  };

  // 🔍 filter messages (FIXED)
  const filteredMessages = messages.filter(
    (m) =>
      m &&
      m.sender &&
      m.receiver &&
      receiver &&
      ((String(m.sender) === String(userId) &&
        String(m.receiver) === String(receiver._id)) ||
        (String(m.sender) === String(receiver._id) &&
          String(m.receiver) === String(userId)))
  );

  return (
    <div style={{ display: "flex", height: "100vh", background: "#020617" }}>
      <Sidebar setReceiver={setReceiver} currentUser={userId} />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg,#020617,#0f172a)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: 15,
            borderBottom: "1px solid #1e293b",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 35,
              height: 35,
              borderRadius: "50%",
              background: "#334155",
            }}
          />
          <div>
            <div style={{ color: "white" }}>
              {receiver ? receiver.username : "Select a user"}
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>
              ● Online
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: 15 }}>
          {filteredMessages.map((msg, i) => (
            <Message key={msg._id || i} msg={msg} currentUser={userId} />
          ))}
          <div ref={chatRef}></div>
        </div>

        {/* Input */}
        <div
          style={{
            display: "flex",
            padding: 10,
            background: "#020617",
            borderTop: "1px solid #1e293b",
          }}
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: 12,
              borderRadius: 30,
              border: "none",
              outline: "none",
              background: "#1e293b",
              color: "white",
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              marginLeft: 10,
              padding: "10px 20px",
              borderRadius: 30,
              border: "none",
              background: "#22c55e",
              color: "white",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}