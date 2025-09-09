import React from 'react';
import './css/NewPost.css';

const NewPost = ({ handleSubmit, postBody, postTitle, setPostBody, setPostTitle }) => {
  return (
    <main className="newpost-container">
      <form className="newpost-form" onSubmit={handleSubmit}>
        <h2>Create a New Post</h2>

        <label htmlFor="postTitle">Title:</label>
        <input
          id="postTitle"
          type="text"
          required
          value={postTitle}
          onChange={(e) => setPostTitle(e.target.value)}
          placeholder="Enter your post title"
        />

        <label htmlFor="postBody">Post:</label>
        <textarea
          id="postBody"
          required
          value={postBody}
          onChange={(e) => setPostBody(e.target.value)}
          placeholder="Write something awesome..."
          rows="6"
        ></textarea>

        <button type="submit">Publish</button>
      </form>
      
    </main>
  );
};

export default NewPost;
