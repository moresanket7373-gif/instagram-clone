import { useState } from 'react';

function LikeButton({ initialLikes }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };
  

  return (
    <button
      onClick={handleLike}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '18px',
        color: liked ? 'red' : 'black',
        padding: '8px 10px'
      }}
    >
      {liked ? '❤️' : '🤍'} {likes} likes
    </button>
  );
}

export default LikeButton;