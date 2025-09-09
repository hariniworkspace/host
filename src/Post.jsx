import React from "react";
import { Link } from "react-router-dom";

const Post = ({ post }) => {
  return (
    <article className="post-preview">
      <h2>
        <Link to={`/post/${post.id}`}>{post.title}</Link>
      </h2>
      <p>{post.datetime}</p>
      <p>
        <Link to={`/post/${post.id}`}>
          {post.body.length <= 25 ? post.body : `${post.body.slice(0, 50)}...`}
        </Link>
      </p>
    </article>
  );
};

export default Post;
