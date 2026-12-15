import { useState } from "react";

// [THÊM MỚI] Dòng tin nhắn góc phải dưới & bảng nhắn tin kiểu Instagram
function ChatWidget({ posts, isOpen, onToggle }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState({
    1: [{ sender: "Nguyễn Minh Anh", text: "Chào Nhơn, làm xong bài buổi 5 chưa?" }],
    2: [{ sender: "Trần Quốc Bảo", text: "Giao diện mới nhìn xịn quá!" }]
  });

  function handleSend() {
    if (!selectedUser || text.trim() === "") return;
    const userId = selectedUser.id;
    const currentMsgs = messages[userId] || [];

    setMessages(prev => ({
      ...prev,
      [userId]: [...currentMsgs, { sender: "Bạn", text: text.trim() }]
    }));
    setText("");
  }

  return (
    <div className="chat-widget">
      {/* Trạng thái thu gọn: Nút Tin nhắn góc dưới phải */}
      {!isOpen ? (
        <button className="chat-pill" onClick={onToggle}>
          <span className="chat-pill-left">✈️ Tin nhắn</span>
          <div className="chat-pill-avatars">
            {posts.slice(0, 3).map(p => (
              <img key={p.id} src={p.avatar} alt={p.author} />
            ))}
          </div>
        </button>
      ) : (
        /* Trạng thái mở: Bảng nhắn tin */
        <div className="chat-box">
          <div className="chat-header">
            {selectedUser ? (
              <div className="chat-header-user">
                <button
                  className="chat-back"
                  onClick={() => setSelectedUser(null)}
                >
                  ←
                </button>
                <strong>{selectedUser.author}</strong>
              </div>
            ) : (
              <strong>Tin nhắn</strong>
            )}
            <button className="close-btn" onClick={onToggle}>✕</button>
          </div>

          {!selectedUser ? (
            /* Danh sách bạn bè để chọn nhắn tin */
            <div className="chat-list">
              {posts.map(user => {
                const userMsgs = messages[user.id] || [];
                const lastMsg =
                  userMsgs.length > 0
                    ? userMsgs[userMsgs.length - 1].text
                    : "Bắt đầu cuộc trò chuyện...";
                return (
                  <div
                    key={user.id}
                    className="chat-user-row"
                    onClick={() => setSelectedUser(user)}
                  >
                    <img src={user.avatar} alt={user.author} />
                    <div className="chat-user-info">
                      <strong>{user.author}</strong>
                      <span>{lastMsg}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Khung chat với 1 người */
            <div className="chat-room">
              <div className="chat-messages">
                {(messages[selectedUser.id] || []).length === 0 ? (
                  <p className="no-comment">Hãy gửi lời chào đến {selectedUser.author}!</p>
                ) : (
                  (messages[selectedUser.id] || []).map((m, idx) => (
                    <div
                      key={idx}
                      className={m.sender === "Bạn" ? "msg-bubble me" : "msg-bubble"}
                    >
                      <strong>{m.sender}: </strong>{m.text}
                    </div>
                  ))
                )}
              </div>

              <div className="chat-input">
                <input
                  type="text"
                  placeholder="Nhắn tin..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button onClick={handleSend}>Gửi</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ChatWidget;