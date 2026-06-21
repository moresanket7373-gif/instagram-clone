import React from "react";

function Navbar({ setPage }) {
  return (
    <div style={navbar}>
      <span onClick={() => setPage("home")} style={icon}>🏠</span>
      <span onClick={() => setPage("reels")} style={icon}>🎬</span>
      <span onClick={() => setPage("profile")} style={icon}>👤</span>
    </div>
  );
}

const navbar = {
  position: "fixed",
  bottom: 0,
  width: "100%",
  background: "#fff",
  borderTop: "1px solid #dbdbdb",
  display: "flex",
  justifyContent: "space-around",
  padding: "10px 0",
  zIndex: 1000
};

const icon = {
  fontSize: "22px",
  cursor: "pointer"
};

export default Navbar;