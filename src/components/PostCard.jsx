import { useState } from "react";

// Props: post { title, category, date, excerpt, content }
// State: expanded - toggled by the Read more / Show less button.
function PostCard({ post }) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="card">
      <span className="tag">{post.category}</span>
      <h3>{post.title}</h3>
      <p className="meta">{formattedDate}</p>
      <p>{expanded ? post.content : post.excerpt}</p>
      <button type="button" className="link-btn" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show less" : "Read more"}
      </button>
    </article>
  );
}

export default PostCard;
