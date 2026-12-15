// [THÊM MỚI] Component hiển thị ảnh bìa, avatar và giới thiệu cá nhân
function ProfileBanner({ totalPosts }) {
  return (
    <section className="profile-card">
      {/* Ảnh nền (Cover Photo) tone biển & bầu trời */}
      <div className="profile-cover">
        <span className="cover-badge">Tech & Ocean Vibe 🌊</span>
      </div>

      {/* Khu vực Avatar + Thông tin giới thiệu */}
      <div className="profile-info">
        <img
          className="profile-avatar"
          src="/public/images/image.png"
          alt="Avatar cá nhân"
        />
        <div className="profile-details">
          <h2>Nguyễn Văn Nhơn</h2>
          <p className="profile-bio">
            Sinh viên CNTT • Yêu thích lập trình Web React, công nghệ và bóng đá ⚽💻
          </p>
          <div className="profile-stats">
            <span><strong>{totalPosts}</strong> Bài viết</span>
            <span>•</span>
            <span><strong>TP.HCM</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileBanner;