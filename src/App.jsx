import React, { useState } from "react";
import "./index.css";
import "./App.css";

import StoriesBar from "./Storiesbar";
import PostCard from "./card";
import ReelCard from "./ReelCard";
import SearchBar from "./SearchBar";
import Feed from "./Feed";
import Profile from "./Profile";
import ReelsPage from "./ReelsPage";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="instagram">

      {/* ✅ LEFT SIDEBAR */}
      <div className="sidebar">

        <h2 className="logo">Instagram</h2>

        <div className="menu">
          <p onClick={() => setPage("home")}>🏠 Home</p>
          <p>🔍 Search</p>
          <p onClick={() => setPage("reels")}>🎬 Reels</p>
          <p>💬 Messages</p>
          <p>❤️ Notifications</p>
          <p>➕ Create</p>
          <p onClick={() => setPage("profile")}>👤 Profile</p>
        </div>

      </div>

      {/* ✅ CENTER CONTENT */}
      <div className="feed">

        {/* 🏠 HOME PAGE */}
        {page === "home" && (
          <>

            {/* SEARCH */}
            <SearchBar />

            {/* STORIES */}
            <StoriesBar />

            {/* API FEED */}
            <Feed />

            {/* STATIC POSTS */}

            <PostCard
              username="Prajwal Patil"
              caption="This is a sample post."
              likes={10}
              location="New York"
              images={[
                "https://picsum.photos/500?1",
                "https://picsum.photos/500?2"
              ]}
            />

            <ReelCard
              username="travel_vibes"
              video="https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
              caption="Exploring mountains 🏔️"
            />

            <PostCard
              username="priya_sharma"
              caption="Sunset at Marine Drive 🌅"
              likes={3412}
              location="Mumbai"
              images={[
                "https://picsum.photos/500?3",
                "https://picsum.photos/500?4"
              ]}
            />

          </>
        )}

        {/* 🎬 REELS PAGE */}
        {page === "reels" && <ReelsPage />}

        {/* 👤 PROFILE PAGE */}
        {page === "profile" && <Profile />}

      </div>

      {/* ✅ RIGHT SIDEBAR */}
      <div className="rightbar">

        {/* PROFILE */}
        <div className="profile-box">

          <img
            src="https://i.pravatar.cc/50"
            alt="profile"
            className="profile-img"
          />

          <div>
            <h4>prajwal_patil</h4>
            <p>Suggested for you</p>
          </div>

        </div>

        {/* SUGGESTIONS */}
        <h4 className="suggested">Suggested for you</h4>

        <div className="suggestion">
          <span>rahul_k</span>
          <button>Follow</button>
        </div>

        <div className="suggestion">
          <span>priya_sharma</span>
          <button>Follow</button>
        </div>

        <div className="suggestion">
          <span>travel_world</span>
          <button>Follow</button>
        </div>

        <div className="suggestion">
          <span>nature_clicks</span>
          <button>Follow</button>
        </div>

        <div className="suggestion">
          <span>daily_updates</span>
          <button>Follow</button>
        </div>

      </div>

    </div>
  );
}

export default App;