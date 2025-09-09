import React from "react";
import { Link, Outlet } from "react-router-dom";

const PostLayot = () => {
  return (
    <>
      <Link to="/post/1">Post 1</Link>
      <br />
      <Link to="/post/2">Post 2</Link>
      <br />
      <Link to="/post/3">Post 3</Link>
      <br />
      <Link to="/post/newpost">Newpost</Link>
      <Outlet />
    </>
  );
};

export default PostLayot;
