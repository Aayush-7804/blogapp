import FeaturedPosts from "@/components/Home/FeaturedPosts";
import Hero from "@/components/Home/Hero";
import React from "react";

const DUMMY = [
  {
    title: "Getting Start",
    image: "getting-started-nextjs.png",
    excerpt: "NextJs is react framework for production",
    date: "6584-02-24",
    slug: "getting-start-1",
  },
  {
    title: "Getting Start",
    image: "getting-started-nextjs.png",
    excerpt: "NextJs is react framework for production",
    date: "6584-02-24",
    slug: "getting-start-2",
  },
  {
    title: "Getting Start",
    image: "getting-started-nextjs.png",
    excerpt: "NextJs is react framework for production",
    date: "6584-02-24",
    slug: "getting-start-3",
  },
];
function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPosts posts={DUMMY} />
    </>
  );
}

export default HomePage;
