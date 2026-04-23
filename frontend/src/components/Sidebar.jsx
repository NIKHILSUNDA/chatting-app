export default function Sidebar({ setReceiver, currentUser }) {
  const users = [
    { _id: "69ea68242a01e50211b1b2fd", username: "User 1" },
    { _id: "69ea68a42a01e50211b1b2fe", username: "User 2" },
  ];

  return (
    <div
      style={{
        width: 260,
        background: "#0f172a",
        color: "white",
        padding: 15,
        borderRight: "1px solid #1e293b",
      }}
    >
      <h3 style={{ marginBottom: 15 }}>Chats</h3>

      {users
        .filter((u) => u._id !== currentUser)
        .map((u) => (
          <div
            key={u._id}
            onClick={() => setReceiver(u)} // ✅ FULL OBJECT PASS
            style={{
              display: "flex",
              alignItems: "center",
              padding: 10,
              marginBottom: 8,
              borderRadius: 10,
              background: "#1e293b",
              cursor: "pointer",
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: 35,
                height: 35,
                borderRadius: "50%",
                background: "#334155",
                marginRight: 10,
              }}
            />

            <div style={{ flex: 1 }}>
              <div>{u.username}</div>
              <div style={{ fontSize: 12, color: "#94a3b8" }}>
                ● Online
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}