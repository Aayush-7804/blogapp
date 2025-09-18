import React from "react";
import classes from "./All-Post.module.css";
import PostGrid from "./Post-Grid";


function AllPost(props) {
  return (
    <section className={classes.posts}>
      <h1>All Posts</h1>
      <PostGrid posts={props.posts} />
    </section>
  );
}

export default AllPost;
