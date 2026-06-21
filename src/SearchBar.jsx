import { useState } from "react";

const allUsers = [
  { id: 1, username: "priya_sharma", followers: "12.4k" },
  { id: 2, username: "rahul_k", followers: "8.1k" },
  { id: 3, username: "ananya_nair", followers: "5.6k" },
  { id: 4, username: "vijay_joshi", followers: "3.9k" },
  { id: 5, username: "shreya_mehta", followers: "3.2k" },
];

function SearchBar() {
  const [query, setQuery] = useState("");

  const filtered = allUsers.filter((u) =>
    u.username.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "10px" }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
        style={{
          width: "100%",
          padding: "8px 12px",
          fontSize: "14px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {filtered.map((u) => (
        <div
          key={u.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "8px 4px",
            borderBottom: "1px solid #eee",
          }}
        >
          <span>{u.username}</span>
          <span style={{ color: "gray", fontSize: "12px" }}>
            {u.followers} followers
          </span>
        </div>
      ))}

      {filtered.length === 0 && (
        <p style={{ color: "gray" }}>No users found.</p>
      )}
    </div>
  );
}

export default SearchBar;