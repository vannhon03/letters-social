import { useState } from "react";

// [THÊM MỚI] Thanh Story kiểu Instagram, tận dụng luôn danh sách posts
function StoryBar({ posts }) {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section className="story-wrapper">
      <div className="story-bar">
        {posts.map(post => (
          <div
            key={post.id}
            className="story-item"
            onClick={() => setActiveStory(post)}
          >
            <div className="story-ring">
              <img src={post.avatar} alt={post.author} />
            </div>
            <span className="story-name">{post.author}</span>
          </div>
        ))}
      </div>

      {/* Khung xem Story khi bấm vào */}
      {activeStory && (
        <div className="story-modal" onClick={() => setActiveStory(null)}>
          <div className="story-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="story-modal-header">
              <div className="author-box">
                <img
                  className="post-avatar"
                  src={activeStory.avatar}
                  alt={activeStory.author}
                />
                <div>
                  <strong>{activeStory.author}</strong>
                  <div className="story-time">{activeStory.time}</div>
                </div>
              </div>
              <button
                className="close-btn"
                onClick={() => setActiveStory(null)}
              >
                ✕
              </button>
            </div>
            <div className="story-modal-body">
              <p>"{activeStory.content}"</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default StoryBar;