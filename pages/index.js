import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center mt-10 min-h-screen">
      <h2 className="text-3xl font-bold">Welcome in Our company</h2>
      <p className="mt-3 text-gray-600">Discover Amazing company!</p>
      <div className="mt-6 space-x-4">
        <Link href="/about" className="text-white bg-blue-600 p-4 rounded shadow-lg">Explore About page</Link>
      </div>
    </div>
  )
}
