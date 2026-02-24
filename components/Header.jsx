"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = ({ children }) => {
  return (
    <>
      <nav className="flex justify-between items-center bg-blue-600">
        <Link href="/">
          <Image
            src="/image.png"
            alt="Footies"
            width={120}
            height={40}
            className="cursor-pointer ml-8 w-15 h-15 rounded-full m-2"
          />
        </Link>
        <div className="flex gap-4 text-white mr-8">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
           <Link href="/blog">Blog</Link>
        </div>
      </nav>
      <main className="flex-grow p-6">{children}</main>
      <footer className="p-4 bg-blue-600 text-white text-center mt-4">
        <p>&copy; 2026 dhiraj practice</p>
      </footer>
    </>
  );
};

export default Header;
