import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "PostData");

export function getPostsFiles() {
  const postFiles = fs.readdirSync(postsDirectory);
  return postFiles;
}

export function getPostData(postIdentity) {
  const postSlug = postIdentity.replace(/\.md$/, "");
  const filePath = path.join(postsDirectory, `${postSlug}.md`);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  const postData = {
    slug: postSlug,
    ...data,
    content,
  };

  return postData;
}

export function getAllPost() {
  const postFiles = getPostsFiles();

  const allPost = postFiles.map((postFile) => {
    return getPostData(postFile);
  });

  const sortedPosts = allPost.sort((postA, postB) =>
    postA.date > postB.date ? -1 : 1
  );

  return sortedPosts;
}

export function getFeaturedPosts() {
  const allPost = getAllPost();

  const featuredPosts = allPost.filter((post) => post.isFeatured);

  return featuredPosts;
}
