const posts = [
  {
    id: "1",
    title: "First Blog Post dhiraj",
    content: "This is the first blog post content.",
  },
  {
    id: "2",
    title: "Second Blog Post",
    content: "This is the second blog post content.",
  },
  {
    id: "3",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "4",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "5",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "6",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "7",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "8",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "9",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "10",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
  {
    id: "11",
    title: "Third Blog Post",
    content: "This is the third blog post content.",
  },
];

export async function getStaticProps({ params }) {
  const post = posts.find((p) => p.id === params.id);
   console.log("post:",post);
    console.log("params:",params);
  return {
    props: {
      post,
    },
  };
}

export async function getStaticPaths() {
  const paths = posts.map((post) => ({
    params: { id: post.id },
  }));
  console.log("path:",paths);
  return {
    paths,
    fallback: false,
  };
}
export default function BlogPost({ post }) {
  if (!post) return <p className="text-2xl text-center">Post not found...</p>;
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700">{post.content}</p>
    </div>
  );
}
