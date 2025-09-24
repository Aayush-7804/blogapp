import PostContent from "@/components/Posts/Post-Detail/Post-Content";
import { getPostData, getPostsFiles } from "@/lib/posts-util";
import Head from "next/head";
import React from "react";

function PostDetailPage(props) {
  return (
    <>
      <Head>
        <title>{props.post.title}</title>
        <meta name="description" content={props.post.excerpt} />
      </Head>
      <PostContent post={props.post} />
    </>
  );
}

export default PostDetailPage;

export async function getStaticPaths() {
  const allPosts = getPostsFiles();
  const slugs = allPosts.map((post) => post.replace(/\.md$/, ""));
  const params = slugs.map((s) => ({ params: { slug: s } }));
  return {
    paths: params,
    fallback: false,
  };
}

export async function getStaticProps(context) {
  const { params } = context;
  const { slug } = params;
  const postDetail = getPostData(slug);
  return {
    props: {
      post: postDetail,
    },
    revalidate: 10,
  };
}
