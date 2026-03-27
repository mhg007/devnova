import { posts } from "../../../data/posts";

export default async function BlogPost({ params }: any) {
  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) return <div>Post not found</div>;

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}