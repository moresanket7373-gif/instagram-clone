import React, { useEffect, useRef } from "react";

const reels = [
  {
    id: 1,
    video: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
    username: "travel_vibes",
    caption: "Exploring mountains 🏔️"
  },
  {
    id: 2,
    video: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",
    username: "foodie_life",
    caption: "Street food 😋"
  },
  {
    id: 3,
    video: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4",
    username: "nature_world",
    caption: "Beautiful nature 🌿"
  }
];

function ReelsPage() {
  const videoRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            video.play();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.7 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, []);

  return (
    <div style={container}>
      {reels.map((reel, index) => (
        <div key={reel.id} style={reelBox}>

          {/* 🎥 Video */}
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={reel.video}
            loop
            muted
            playsInline
            style={video}
          />

          {/* 🔹 Info */}
          <div style={overlay}>
            <h4>@{reel.username}</h4>
            <p>{reel.caption}</p>
          </div>

          {/* 🔸 Actions */}
          <div style={actions}>
            <span>❤️</span>
            <span>💬</span>
            <span>📤</span>
          </div>

        </div>
      ))}
    </div>
  );
}

/* 🎨 Styles */

const container = {
  height: "100vh",
  overflowY: "scroll",
  scrollSnapType: "y mandatory"
};

const reelBox = {
  height: "100vh",
  scrollSnapAlign: "start",
  position: "relative"
};

const video = {
  width: "100%",
  height: "100%",
  objectFit: "cover"
};

const overlay = {
  position: "absolute",
  bottom: "20px",
  left: "10px",
  color: "#fff"
};

const actions = {
  position: "absolute",
  right: "10px",
  bottom: "80px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  fontSize: "22px",
  color: "#fff"
};

export default ReelsPage;