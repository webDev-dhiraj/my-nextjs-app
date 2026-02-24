"use client"

import Image from "next/image";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("FormData:", formData);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div className="flex mt-1 min-h-screen ">
      <div className="w-1/2 relative ">
        <Image src="/imagecopy.png" alt="imagecopy" fill className=" " />
      </div>
      <div className="w-1/2 flex flex-col justify-center items-center">
        <h2 className="text-4xl font-bold text-blue-600">Cantact Us</h2>
        <form
          onSubmit={handleSubmit}
          action=""
          className=" w-4/4 p-4 rounded  "
        >
          <div className="flex flex-col mt-4 ">
            <label htmlFor="">Name</label>
            <input
              onChange={handleChange}
              type="text"
              name="name"
              value={formData.name}
              className="border border-blue-700  h-10 rounded focus:outline-none p-2"
            />
          </div>
          <div className="flex flex-col mt-4 ">
            <label htmlFor="">Email</label>
            <input
              onChange={handleChange}
              type="email"
              name="email"
              value={formData.email}
              className="border border-blue-700  h-10 rounded focus:outline-none p-2"
            />
          </div>
          <div className="flex flex-col mt-4">
            <label htmlFor="message">Message</label>
            <textarea
              onChange={handleChange}
              id="message"
              className="border border-blue-700 rounded p-2 focus:outline-none"
              rows={4}
              name="message"
              value={formData.message}
            ></textarea>
          </div>
          <button className="bg-blue-600 p-2 mt-10 text-white font-extrabold rounded w-full">
            submit
          </button>
        </form>
      </div>
    </div>
  );
}
