import { useState } from "react";

// [THÊM MỚI] Nhận thêm callback onAddComment từ NewsFeed
function PostCard({ post, onLike, onAddComment }) {
  console.log("Render PostCard:", post.id);

  // [THÊM MỚI] State nội bộ để ẩn/hiện khung bình luận và lưu nội dung đang gõ
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  // [THÊM MỚI] Hàm gửi bình luận về App.jsx
  function handleSendComment() {
    if (commentText.trim() === "") return;
    onAddComment(post.id, commentText.trim());
    setCommentText("");
  }

  return (
    <article className="post-card">
      <div className="post-meta">
        {/* [THÊM MỚI] Hiển thị avatar cạnh tên tác giả */}
        <div className="author-box">
          <img className="post-avatar" src={post.avatar} alt={post.author} />
          <strong>{post.author}</strong>
        </div>
        <span>{post.time}</span>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-actions">
        <div className="post-stats">
          <span>👍 {post.likes} lượt thích</span>
          {/* [THÊM MỚI] Đếm số bình luận */}
          <span>💬 {post.comments.length} bình luận</span>
        </div>

        <div className="action-buttons">
          <button onClick={() => onLike(post.id)}>Thích</button>
          {/* [THÊM MỚI] Nút bật/tắt khung bình luận */}
          <button
            className="btn-secondary"
            onClick={() => setShowComments(prev => !prev)}
          >
            {showComments ? "Ẩn bình luận" : "Bình luận"}
          </button>
        </div>
      </div>

      {/* [THÊM MỚI] Khu vực hiển thị & nhập bình luận */}
      {showComments && (
        <div className="comment-section">
          <div className="comment-list">
            {post.comments.length === 0 ? (
              <p className="no-comment">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
            ) : (
              post.comments.map(cmt => (
                <div key={cmt.id} className="comment-item">
                  <strong>{cmt.user}:</strong> {cmt.text}
                </div>
              ))
            )}
          </div>

          <div className="comment-input-box">
            <input
              type="text"
              placeholder="Viết bình luận của bạn..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button onClick={handleSendComment}>Gửi</button>
          </div>
        </div>
      )}
    </article>
  );
}

export default PostCard;