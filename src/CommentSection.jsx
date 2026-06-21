import { useState } from "react";

function CommentSection() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const addComment = () => {
    if (text.trim() === "") return;

    setComments([...comments, text]);
    setText("");
  };

  return (
    <div style={{ padding: "8px 12px" }}>
      
      {/* Existing Comments */}
      {comments.map((c, i) => (
        <p key={i} style={{ margin: "4px 0", fontSize: "13px" }}>
          <strong>User:</strong> {c}
        </p>
      ))}

      {/* Input */}
      <div style={{ display: "flex", marginTop: "6px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment..."
          style={{
            flex: 1,
            padding: "6px",
            border: "1px solid #ccc",
            borderRadius: "4px"
          }}
        />
        <button
          onClick={addComment}
          style={{
            marginLeft: "6px",
            padding: "6px 10px",
            cursor: "pointer"
          }}
        >
          Post
        </button>
      </div>

    </div>
  );
}

export default CommentSection;