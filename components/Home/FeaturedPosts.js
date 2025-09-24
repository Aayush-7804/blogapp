import React from "react";
import classes from "./FeaturedPosts.module.css";
import PostGrid from "../Posts/Post-Grid";

function FeaturedPosts(props) {
  return (
    <section className={classes.latest}>
      <h2>Featured Posts</h2>
      <PostGrid posts={props.posts} />
    </section>
  );
}

export default FeaturedPosts;
