import { useParams, Link } from "react-router-dom";

const SinglePost = ({ posts }) => {
  const { id } = useParams();
  const post = posts.find((p) => p.id.toString() === id);

  if (!post) {
    return (
      <main>
        <h2>Post Not Found</h2>
        <p>Sorry, the post you're looking for doesn't exist.</p>
        <Link to="/">Go Back</Link>
      </main>
    );
  }

  return (
    <main className="single-post">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <Link to="/">← Back to All Posts</Link>
    </main>
  );
};

export default SinglePost;
