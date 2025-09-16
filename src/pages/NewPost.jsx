import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NewPost.css";

export default function NewPost({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
      alert("Please fill in both fields!");
      return;
    }
    addPost(title, content);
    navigate("/blog"); // go back after adding post
  };

  return (
    <div className="new-post-container">
      <form className="new-post-form" onSubmit={handleSubmit}>
        <h2>Create New Post</h2>
        <input
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Enter post content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="5"
        ></textarea>
        <button type="submit">Post</button>
        <button
          type="button"
          className="cancel-btn"
          onClick={() => navigate("/blog")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}
