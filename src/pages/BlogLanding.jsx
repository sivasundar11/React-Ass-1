import React from "react";
import { useNavigate } from "react-router-dom";
import "./BlogLanding.css";

export default function BlogLanding({ posts }) {
  const navigate = useNavigate();

  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1>My Blog</h1>
        <button
          className="new-post-btn"
          onClick={() => navigate("/new-post")}
        >
          + New Post
        </button>
      </header>

      <section className="blog-posts">
        {posts.map((post, index) => (
          <article key={index} className="post-card">
            <h2>{post.title}</h2>
            <p>{post.content}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
