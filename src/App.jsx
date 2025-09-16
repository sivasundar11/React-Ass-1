import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import BlogLanding from "./pages/BlogLanding";
import NewPost from "./pages/NewPost";

export default function App() {
  const [posts, setPosts] = useState([]);

  // helper function to add post
  const addPost = (title, content) => {
    setPosts([...posts, { title, content }]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/blog" element={<BlogLanding posts={posts} />} />
        <Route path="/new-post" element={<NewPost addPost={addPost} />} />
      </Routes>
    </Router>
  );
}
