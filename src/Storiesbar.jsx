import React from 'react';

const users = [
  { id: 1, username: "priya_s", initials: "PS", color: "#F4C0D1" },
  { id: 2, username: "rahul_k", initials: "RK", color: "#B5D4F4" },
  { id: 3, username: "ananya_n", initials: "AN", color: "#9FE1CB" },
  { id: 4, username: "vijay_j", initials: "VJ", color: "#CECBF6" },
];

function StoryCircle({ username, initials, color }) {
  return (
    <div style={{ textAlign: 'center', margin: '0 8px' }}>
      <div style={{
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        border: '3px solid #e1306c'
      }}>
        {initials}
      </div>
      <p style={{ fontSize: '11px', marginTop: '4px' }}>
        {username}
      </p>
    </div>
  );
}

function StoriesBar() {
  return (
    <div style={{
      display: 'flex',
      padding: '10px',
      overflowX: 'auto'
    }}>
      {users.map(user => (
        <StoryCircle key={user.id} {...user} />
      ))}
    </div>
  );
}

export default StoriesBar;