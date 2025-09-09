import React from "react";
import Feed from "./Feed";
import "./css/Home.css";

const Home = ({ posts }) => {
  return (
    <main className="home-container">
      <section className="home-header">
        <h1>Welcome to MyBlog 📝</h1>
        <p>Read the latest posts, thoughts, and updates.</p>
      </section>

      <hr className="divider" />

      <section className="home-posts">
        {posts.length ? (
          <Feed posts={posts} />
        ) : (
          <p className="no-posts">No posts available right now.</p>
        )}
      </section>
    </main>
  );
};

export default Home;
