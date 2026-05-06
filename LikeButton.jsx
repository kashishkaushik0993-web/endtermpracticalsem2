import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  function toggleLike() {
    setLiked(!liked);
  }

  return (
    <button
      onClick={toggleLike}
      style={{
        fontSize: "40px",
        border: "none",
        background: "none",
        cursor: "pointer"
      }}
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}

export default LikeButton;