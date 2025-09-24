import FeaturedPosts from "@/components/Home/FeaturedPosts";
import Hero from "@/components/Home/Hero";
import { getFeaturedPosts } from "@/lib/posts-util";
import Head from "next/head";
import React from "react";

function HomePage(props) {
  return (
    <>
      <Head>
        <title>Welcome to My Blog</title>
        <meta name="description" content="I post my skills in this blog" />
      </Head>
      <Hero />
      <FeaturedPosts posts={props.posts} />
    </>
  );
}

export default HomePage;

export async function getStaticProps(context) {
  const featuredPosts = getFeaturedPosts();

  return {
    props: {
      posts: featuredPosts,
    },
    revalidate: 10,
  };
}
