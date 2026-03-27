import Link from "next/link";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1>My Blog</h1>
      {posts.map((post) => (
        <div key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </div>
      ))}
    </div>
  );
}