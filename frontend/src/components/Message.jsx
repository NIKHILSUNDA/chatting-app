export default function Message({ msg, currentUser }) {
  const isMe = String(msg.sender) === String(currentUser);

  const avatarText = isMe ? "M" : "U";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isMe ? "flex-end" : "flex-start",
        margin: "8px 0",
        alignItems: "flex-end",
      }}
    >
      {!isMe && (
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#3b82f6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold",
            marginRight: 8,
          }}
        >
          {avatarText}
        </div>
      )}

      <div
        style={{
          padding: "10px 14px",
          borderRadius: 16,
          background: isMe
            ? "linear-gradient(135deg,#22c55e,#16a34a)"
            : "#1e293b",
          color: "white",
          maxWidth: "60%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        <div>{msg.content}</div>

        <div
          style={{
            fontSize: 10,
            opacity: 0.6,
            textAlign: "right",
            marginTop: 4,
          }}
        >
          {msg.createdAt
            ? new Date(msg.createdAt).toLocaleTimeString()
            : ""}
        </div>
      </div>

      {isMe && (
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#22c55e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold",
            marginLeft: 8,
          }}
        >
          {avatarText}
        </div>
      )}
    </div>
  );
}