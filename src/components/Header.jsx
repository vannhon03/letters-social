function Header({ darkMode, onToggleTheme }) {
  return (
    <header className="header">
      <div className="header-inner">
        {/* [THÊM MỚI] Logo LSM kiểu Facebook nằm sát trái */}
        <div className="header-brand">
          <div className="logo-lsm">LSM</div>
          <div>
            <h1>Letters Social Mini</h1>
            
          </div>
        </div>

        {/* Nút chuyển Sáng / Tối nằm sát phải */}
        <button className="theme-btn" onClick={onToggleTheme}>
          {darkMode ? "☀️ Sáng" : "🌙 Tối"}
        </button>
      </div>
    </header>
  );
}

export default Header;