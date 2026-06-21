import React, { useState } from "react";
import ImageSlider from "./ImageSlider";
import CommentSection from "./CommentSection";

function PostCard({ username, caption, likes, location, images }) {
  const [showComments, setShowComments] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  // ❤️ Double Tap Handler
  const handleDoubleTap = () => {
    setShowHeart(true);
    setLikeCount((prev) => prev + 1);

    setTimeout(() => {
      setShowHeart(false);
    }, 800);
  };

  return (
    <div style={cardStyle}>

      {/* 🔹 Header */}
      <div style={header}>
        <div style={avatar}>{username.charAt(0)}</div>

        <div>
          <h4 style={{ margin: 0 }}>{username}</h4>
          <p style={locationStyle}>{location}</p>
        </div>
      </div>

      {/* 🔥 Image with Double Tap */}
      <div onDoubleClick={handleDoubleTap} style={{ position: "relative" }}>
        <ImageSlider images={images} />

        {/* ❤️ Heart Animation */}
        {showHeart && <div style={heart}>❤️</div>}
      </div>

      {/* 🔹 Actions */}
      <div style={actions}>
        <span>❤️</span>

        <span onClick={() => setShowComments(!showComments)}>💬</span>

        <span
          onClick={() => {
            navigator.clipboard.writeText("https://yourpostlink.com");
            alert("Link copied!");
          }}
        >
          📤
        </span>
      </div>

      {/* 🔹 Likes */}
      <p style={likesStyle}>{likeCount} likes</p>

      {/* 🔹 Caption */}
      <p style={captionStyle}>
        <strong>{username}</strong> {caption}
      </p>

      {/* 🔹 Comments */}
      {showComments && <CommentSection />}
    </div>
  );
}

/* 🎨 Styles */

const cardStyle = {
  border: "1px solid #dbdbdb",
  margin: "12px auto",
  maxWidth: "470px",
  borderRadius: "8px",
  background: "#fff"
};

const header = {
  display: "flex",
  alignItems: "center",
  padding: "10px"
};

const avatar = {
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  background: "#e1306c",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: "10px",
  fontWeight: "bold"
};

const locationStyle = {
  margin: 0,
  fontSize: "12px",
  color: "gray"
};

const actions = {
  padding: "8px 12px",
  fontSize: "20px",
  display: "flex",
  gap: "12px",
  cursor: "pointer"
};

const likesStyle = {
  padding: "0 12px",
  fontWeight: "bold"
};

const captionStyle = {
  padding: "4px 12px",
  fontSize: "14px"
};

const heart = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontSize: "60px",
  animation: "pop 0.8s ease"
};

export default PostCard;