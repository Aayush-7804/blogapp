import React from "react";
import classes from "./Post-Content.module.css";
import PostHeader from "./Post-Header";
import ReactMarkDown from "react-markdown";
import Image from "next/image";
import { PrismLight } from "react-syntax-highlighter";
import atomDark from "react-syntax-highlighter/dist/cjs/styles/prism/atom-dark";
import js from 'react-syntax-highlighter/dist/cjs/languages/prism/javascript'
import css from 'react-syntax-highlighter/dist/cjs/languages/prism/css'

PrismLight.registerLanguage('js', js);
PrismLight.registerLanguage('js', css);

function PostContent(props) {
  const { post } = props;
  const imagePath = `/images/posts/${post.slug}/${post.image}`;

  const customRenderers = {
    p: ({ node, children }) => {
      if (
        node.children &&
        node.children[0] &&
        node.children[0].tagName === "img"
      ) {
        const { properties } = node.children[0];
        return (
          <div className={classes.image}>
            <Image
              src={`/images/posts/${post.slug}/${properties.src}`}
              alt={properties.alt}
              width={600}
              height={300}
            />
          </div>
        );
      }
      return <p>{children}</p>;
    },
    code: ({ className, children }) => {
      const language = className ? className.replace("language-", "") : "";
      return (
        <PrismLight style={atomDark} language={language}>
          {children}
        </PrismLight>
      );
    },
  };
  return (
    <article className={classes.content}>
      <PostHeader title={post.title} image={imagePath} />
      <ReactMarkDown components={customRenderers}>{post.content}</ReactMarkDown>
    </article>
  );
}

export default PostContent;
