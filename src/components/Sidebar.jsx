import { useState } from "react";

// [THÊM MỚI] Thanh menu bên trái có thể bấm mở ra / thu vào
function Sidebar({ showFeed, onToggleFeed, darkMode, onToggleTheme, onOpenChat }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className={isOpen ? "sidebar open" : "sidebar"}>
      {/* Nút bấm mở ra / thu vào */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(prev => !prev)}
        title={isOpen ? "Thu gọn menu" : "Mở rộng menu"}
      >
        <span>☰</span>
        {isOpen && <span className="menu-label">Menu</span>}
      </button>

      <nav className="sidebar-nav">
        <button
          className="menu-item"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span>🏠</span>
          {isOpen && <span className="menu-label">Trang chủ</span>}
        </button>

        <button className="menu-item" onClick={onToggleFeed}>
          <span>{showFeed ? "🙈" : "📰"}</span>
          {isOpen && (
            <span className="menu-label">
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </span>
          )}
        </button>

        <button className="menu-item" onClick={onOpenChat}>
          <span>✈️</span>
          {isOpen && <span className="menu-label">Tin nhắn</span>}
        </button>

        <button className="menu-item" onClick={onToggleTheme}>
          <span>{darkMode ? "☀️" : "🌙"}</span>
          {isOpen && (
            <span className="menu-label">
              {darkMode ? "Chế độ Sáng" : "Chế độ Tối"}
            </span>
          )}
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;