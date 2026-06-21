import React from "react";

const posts = [
  "https://picsum.photos/300?1",
  "https://picsum.photos/300?2",
  "https://picsum.photos/300?3",
  "https://picsum.photos/300?4",
  "https://picsum.photos/300?5",
  "https://picsum.photos/300?6"
];

function Profile() {
  return (
    <div style={container}>

      {/* 🔹 Header */}
      <div style={header}>
        
        {/* Avatar */}
        <div style={avatar}>P</div>

        {/* Info */}
        <div style={info}>
          <h3 style={{ margin: 0 }}>sanket_more</h3>
          

          <div style={stats}>
            <span><strong>6</strong> posts</span>
            <span><strong>1.2k</strong> followers</span>
            <span><strong>300</strong> following</span>
          </div>

          <p style={{ marginTop: "6px", fontSize: "14px" }}>
            Welcome to my profile 👋
          </p>
        </div>
      </div>

      {/* 🔹 Edit Profile Button */}
      <button style={button}>Edit Profile</button>

      {/* 🔹 Divider */}
      <div style={divider}></div>

      {/* 🔹 Posts Grid */}
      <div style={grid}>
        {posts.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="post"
            style={gridImage}
          />
        ))}
      </div>

    </div>
  );
}

/* 🎨 Styles */

const container = {
  maxWidth: "470px",
  margin: "0 auto",
  background: "#fff"
};

const header = {
  display: "flex",
  gap: "20px",
  padding: "16px",
  alignItems: "center"
};

const avatar = {
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background: "#e1306c",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "26px",
  fontWeight: "bold"
};

const info = {
  flex: 1
};

const stats = {
  display: "flex",
  gap: "15px",
  fontSize: "14px",
  marginTop: "6px"
};

const button = {
  width: "90%",
  margin: "0 auto",
  display: "block",
  padding: "8px",
  border: "1px solid #dbdbdb",
  background: "#fff",
  borderRadius: "6px",
  cursor: "pointer"
};

const divider = {
  height: "1px",
  background: "#eee",
  margin: "10px 0"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "2px"
};

const gridImage = {
  width: "100%",
  height: "120px",
  objectFit: "cover"
};

export default Profile;