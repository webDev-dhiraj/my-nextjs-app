import Link from "next/link";

const posts = [
  { id: "1", title: "First Blog Post" },
  { id: "2", title: "Second Blog Post" },
  { id: "3", title: "Third Blog Post" },
  { id: "4", title: "fourth Blog Post" },
  { id: "5", title: "five Blog Post" },
  { id: "6", title: "six Blog Post" },
  { id: "7", title: "seven Blog Post" },
  { id: "8", title: "Eight Blog Post" },
  { id: "9", title: "Nine Blog Post" },
  { id: "10", title: "Ten Blog Post" },
  { id: "11", title: "Eleven Blog Post" },
];

export default function Blog() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
      <div className="min-h-screen  flex flex-col justify-center mx-auto max-w-2xl ">
        <ul className="space-y-4">
          {posts.map((post) => {
            return (
              <li key={post.id} className="p-4 border rounded shadow ">
                <Link
                  href={`/blog/${post.id}`}
                  className="text-blue-600 font-semibold underline"
                >
                  {post.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
