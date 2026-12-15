import { useEffect } from "react";
import PostCard from "./PostCard";

// [THÊM MỚI] Nhận thêm prop onAddComment
function NewsFeed({ posts, onLike, onAddComment }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed">
      <h2>Bảng tin ({posts.length} bài viết)</h2>
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onAddComment={onAddComment} // [THÊM MỚI] Truyền callback xuống PostCard
        />
      ))}
    </section>
  );
}

export default NewsFeed;