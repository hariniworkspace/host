import { useState } from "react";
import Post from "./Post";

const Postpage = ({
  posts,
  setPosts,
  postTitle,
  setPostTitle,
  postBody,
  setPostBody,
  editTitle,
  setEditTitle,
  editBody,
  setEditBody,
  handleEdit,
}) => {
  const [editingId, setEditingId] = useState(null);

  const handleDelete = (id) => {
    const filtered = posts.filter((post) => post.id !== id);
    setPosts(filtered);
  };

  const handleEditClick = (post) => {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditBody(post.body);
  };

  return (
    <main className="postpage-container">
      <h2>All Posts</h2>
      {posts
        .slice()
        .reverse()
        .map((post) =>
          editingId === post.id ? (
            <div key={post.id} className="edit-form">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Edit title"
              />
              <textarea
                rows="4"
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                placeholder="Edit body"
              ></textarea>
              <button onClick={() => handleEdit(post.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </div>
          ) : (
            <div key={post.id} className="post-card">
              <Post post={post} />
              <div className="btn-group">
                <button onClick={() => handleEditClick(post)}>Edit</button>
                <button onClick={() => handleDelete(post.id)}>Delete</button>
              </div>
            </div>
          )
        )}
    </main>
  );
};

export default Postpage;
