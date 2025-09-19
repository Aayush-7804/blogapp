import FeaturedPosts from "@/components/Home/FeaturedPosts";
import Hero from "@/components/Home/Hero";
import { getFeaturedPosts } from "@/lib/posts-util";
import React from "react";

function HomePage(props) {
  return (
    <>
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
      posts: featuredPosts
    },
    revalidate: 10
  };
}