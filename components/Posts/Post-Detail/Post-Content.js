import React from "react";
import classes from "./Post-Content.module.css";
import PostHeader from "./Post-Header";
import ReactMarkDown from 'react-markdown'
const DUMMY = {
    title: "Getting Start",
    image: "getting-started-nextjs.png",
    excerpt: "NextJs is react framework for production",
    date: "6584-02-24",
    slug: "getting-start-1",
    content: "# This is first post"
  };
function PostContent() {
    const imagePath = `/images/posts/${DUMMY.slug}/${DUMMY.image}`;

  return (
    <article className={classes.content}>
      <PostHeader title={DUMMY.title} image={imagePath} />
      <ReactMarkDown>{DUMMY.content}</ReactMarkDown>
    </article>
  );
}

export default PostContent;
