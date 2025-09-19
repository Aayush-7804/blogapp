import AllPost from '@/components/Posts/All-Post'
import { getAllPost } from '@/lib/posts-util'
import React from 'react'

function AllPostPage(props) {
  return (
    <AllPost posts={props.posts} />
  )
}

export default AllPostPage

export async function getStaticProps(context) {
  const allPosts = getAllPost()
  return {
    props: {
      posts: allPosts
    },
    revalidate: 10
  };
}