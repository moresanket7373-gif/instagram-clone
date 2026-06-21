import React from 'react';

function ReelCard({ username, video, caption }) {
  return (
    <div style={{
      height: '500px',
      margin: '12px auto',
      maxWidth: '450px',
      position: 'relative',
      borderRadius: '8px',
      overflow: 'hidden',
      background: '#000'
    }}>

      <video
        src={video}
        autoPlay
        loop
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }}
      />

      {/* Overlay */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '10px',
        color: '#fff'
      }}>
        <strong>@{username}</strong>
        <p>{caption}</p>
      </div>

      {/* Actions */}
      <div style={{
        position: 'absolute',
        right: '10px',
        bottom: '60px',
        color: '#fff'
      }}>
        ❤️ 💬 📤
      </div>

    </div>
  );
}

export default ReelCard;