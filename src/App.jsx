import "./App.css";
import Home from "./Home";
import About from "./About";
import NewPost from "./NewPost";
import Postpage from "./Postpage.jsx";
import Nav from "./Nav";
import Missing from "./Missing";
import Post from "./Post";
import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "./Footer";

function App() {
  const navigate = useNavigate();
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "First",
      datetime: "july 12, 2025 6:43 AM",
      body: "Creation of my first post",
    },
    {
      id: 2,
      title: "Second",
      datetime: "july 12, 2025 6:43 AM",
      body: "Creation of my second post",
    },
  ]);
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");

  useEffect(() => {
    const filteredResults = posts.filter(
      (post) =>
        post.body.toLowerCase().includes(search.toLowerCase()) ||
        post.title.toLowerCase().includes(search.toLowerCase())
    );

    setSearchResult([...filteredResults].reverse());
  }, [posts, search]);

  const handleEdit = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id ? { ...post, title: editTitle, body: editBody } : post
    );
    setPosts(updatedPosts);
    setEditTitle("");
    setEditBody("");
    navigate("/"); // redirect to home
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
    const datetime = format(new Date(), "MMMM dd, yyyy pp");
    const newPost = { id, title: postTitle, datetime, body: postBody };
    const allPosts = [...posts, newPost];
    setPosts(allPosts);
    setPostTitle("");
    setPostBody("");
    navigate("/");
  };




  return (
    <div>
      <Nav search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home posts={searchResult} />} />
        <Route
          path="/post"
          element={
            <Postpage
              posts={posts}
              setPosts={setPosts}
              postTitle={postTitle}
              setPostTitle={setPostTitle}
              postBody={postBody}
              setPostBody={setPostBody}
              editTitle={editTitle}
              setEditTitle={setEditTitle}
              editBody={editBody}
              setEditBody={setEditBody}
              handleEdit={handleEdit}
            />
          }
        />

        <Route path="/post/:id" element={<Postpage posts={posts} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Missing />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
