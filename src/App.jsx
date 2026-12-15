import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";         // [THÊM MỚI]
import StoryBar from "./components/StoryBar";       // [THÊM MỚI]
import ProfileBanner from "./components/ProfileBanner"; // [THÊM MỚI]
import NewsFeed from "./components/NewsFeed";
// import ChatWidget from "./components/ChatWidget";   // [THÊM MỚI]
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  // [THÊM MỚI] State quản lý chế độ Tối / Sáng
  const [darkMode, setDarkMode] = useState(false);
  // [THÊM MỚI] State đóng/mở bảng tin nhắn
  // const [isChatOpen, setIsChatOpen] = useState(false);

  console.log("Render App");

  function handleLike(id) {
    setPosts(prev =>
      prev.map(post =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  // [THÊM MỚI] Callback thêm bình luận mới (cập nhật State bất biến giống handleLike)
  function handleAddComment(postId, text) {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                { id: Date.now(), user: "Nguyễn Văn Nhơn", text: text }
              ]
            }
          : post
      )
    );
  }

  // [THÊM MỚI] Hàm bật/tắt chế độ tối
  function handleToggleTheme() {
    setDarkMode(prev => !prev);
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    // [THÊM MỚI] Gắn class "dark" vào khung bọc ngoài khi bật chế độ tối
    <div className={darkMode ? "app-wrapper dark" : "app-wrapper"}>
      <Header darkMode={darkMode} onToggleTheme={handleToggleTheme} />
      <Sidebar
        showFeed={showFeed}
        onToggleFeed={() => setShowFeed(prev => !prev)}
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
        // onOpenChat={() => setIsChatOpen(prev => !prev)}
      />

      <main className="page">
        {/* [THÊM MỚI] Khung giới thiệu cá nhân kiểu Facebook */}
        <ProfileBanner totalPosts={posts.length} />

        {/* Thêm dòng này để hiện thanh Story và hết báo lỗi mờ import */}
        <StoryBar posts={posts} />

        <div className="toolbar">
          <button onClick={() => setShowFeed(prev => !prev)}>
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>

        {showFeed && (
          <NewsFeed
            posts={posts}
            onLike={handleLike}
            onAddComment={handleAddComment} // [THÊM MỚI]
          />
        )}
      </main>
      {/* [THÊM MỚI] Nút Tin nhắn & Bảng nhắn tin nổi góc dưới phải */}
      {/* <ChatWidget
        posts={posts}
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(prev => !prev)}
      /> */}

      <Footer />
    </div>
  );
}

export default App;