import React from "react";
import classes from "./Post-Content.module.css";
import PostHeader from "./Post-Header";
import ReactMarkDown from "react-markdown";

function PostContent(props) {
  const { post } = props;
  const imagePath = `/images/posts/${post.slug}/${post.image}`;

  return (
    <article className={classes.content}>
      <PostHeader title={post.title} image={imagePath} />
      <ReactMarkDown>{post.content}</ReactMarkDown>
    </article>
  );
}

export default PostContent;
