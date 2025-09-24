import AllPost from "@/components/Posts/All-Post";
import { getAllPost } from "@/lib/posts-util";
import Head from "next/head";
import React from "react";

function AllPostPage(props) {
  return (
    <>
      <Head>
        <title>All Posts</title>
        <meta
          name="description"
          content="A list of all posts made by blogger"
        />
      </Head>
      <AllPost posts={props.posts} />
    </>
  );
}

export default AllPostPage;

export async function getStaticProps(context) {
  const allPosts = getAllPost();
  return {
    props: {
      posts: allPosts,
    },
    revalidate: 10,
  };
}
