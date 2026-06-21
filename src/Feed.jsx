import { useState, useEffect } from "react";
import PostCard from "./card";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:3001/posts");

        if (!res.ok) throw new Error("Failed to fetch posts");

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return <p style={centerText}>Loading feed...</p>;
  }

  if (error) {
    return <p style={{ ...centerText, color: "red" }}>{error}</p>;
  }

  return (
    <div style={pageStyle}>
      <div style={feedContainer}>
        {posts.length === 0 && (
          <p style={centerText}>No posts available</p>
        )}

        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}

/* Styles */

const pageStyle = {
  background: "#fafafa",
  minHeight: "100vh",
  paddingTop: "10px"
};

const feedContainer = {
  maxWidth: "470px",
  margin: "0 auto"
};

const centerText = {
  textAlign: "center",
  padding: "20px",
  color: "gray"
};

export default Feed;