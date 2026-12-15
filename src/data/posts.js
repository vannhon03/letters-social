export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    // [THÊM MỚI] Ảnh đại diện tự động theo tên
    avatar: "/public/images/bao.png",
    time: "08:30",
    content: "Hôm nay bắt đầu học React!",
    likes: 4,
    // [THÊM MỚI] Danh sách bình luận mẫu
    comments: [
      { id: 101, user: "Trần Quốc Bảo", text: "Cố lên nha, React cuốn lắm!" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    avatar: "/public/images/dog.png",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên.",
    likes: 7,
    comments: []
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    avatar: "/public/images/meo.png",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện.",
    likes: 2,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    avatar: "/public/images/nai.png",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật.",
    likes: 9,
    comments: [
      { id: 102, user: "Võ Gia Huy", text: "Chuẩn luôn, kết hợp useEffect nữa là hết bài." }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    avatar: "/public/images/panda.png",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini!",
    likes: 3,
    comments: []
  }
];