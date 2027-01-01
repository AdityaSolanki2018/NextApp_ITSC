"use client";

import useInquiry from "@/lib/useInquiry";
import React, { useState } from "react";
import Container from "../Container";
import { FaPhone, FaUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Button from "../Button";

const QuerySec = () => {
  const [query, setQuery] = useState({
    name: "",
    number: "",
    email: "",
    type: "",
    userQuery: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuery((prevQuery) => ({ ...prevQuery, [name]: value }));
  };

  const { loading, handleSubmit } = useInquiry(query, setQuery);

  return (
    <div id="query-form" className="relative flex justify-end px-4 sm:px-8 md:px-16 my-8 scroll-mt-24">
      {/* <Image
        src="/icons/query-svg.svg"
        width={300}
        height={300}
        alt="Illustration"
        className="absolute -top-10 md:top-0 right-0 md:left-10 z-10"
      /> */}
      {/* <Image
        src="/images/queryimg.png"
        width={580}
        height={400}
        alt="Query"
        className="absolute bottom-0 -left-20 md:left-0 -z-10 hidden md:block"
      /> */}

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-gray-100 dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md mx-auto"
      >
        <Container
          title="Query Section"
          h1="Got questions? We’re here to help."
          textAllign="text-center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="flex items-center border rounded-md p-2 focus-within:border-teal-500">
            <FaUser className="text-gray-500 size-5 mr-2" />
            <input
              required
              type="text"
              name="name"
              aria-label="Full name"
              autoComplete="name"
              value={query.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="min-w-0 w-full outline-none bg-transparent placeholder:text-gray-600 dark:placeholder:text-gray-300"
            />
          </div>

          <div className="flex items-center border rounded-md p-2 focus-within:border-teal-500">
            <FaPhone className="text-gray-500 size-5 mr-2" />
            <input
              required
              type="tel"
              autoComplete="tel"
              pattern="(?:\+?91[ \-]?)?[0-9](?:[ \-]?[0-9]){9}"
              title="Enter 10 digits, optionally prefixed with +91. Spaces and hyphens are allowed."
              name="number"
              aria-label="Phone number"
              value={query.number}
              onChange={handleChange}
              placeholder="Phone Number"
              className="min-w-0 w-full outline-none bg-transparent placeholder:text-gray-600 dark:placeholder:text-gray-300"
            />
          </div>

          <div className="flex items-center border rounded-md p-2 focus-within:border-teal-500 col-span-1 md:col-span-2">
            <MdEmail className="text-gray-500 size-5 mr-2" />
            <input
              required
              type="email"
              autoComplete="email"
              pattern="[^@\s.]+(?:\.[^@\s.]+)*@[^@\s]+\.[A-Za-z]{2,}"
              title="Enter an email address like name@example.com."
              name="email"
              aria-label="Email address"
              value={query.email}
              onChange={handleChange}
              placeholder="Email"
              className="min-w-0 w-full outline-none bg-transparent placeholder:text-gray-600 dark:placeholder:text-gray-300"
            />
          </div>

          <div className="col-span-1 md:col-span-2">
            <select
              name="type"
              value={query.type}
              onChange={handleChange}
              aria-label="Type of inquiry"
              className="w-full capitalize bg-transparent p-2.5 h-full text-gray-600 dark:text-gray-300 border rounded-md focus:border-teal-500 focus:outline-none"
            >
              <option value="" disabled hidden>
                Type of inquiry
              </option>
              <option
                value="consultation"
                className="bg-white dark:bg-gray-800 dark:text-gray-300"
              >
                Consultation
              </option>
              <option
                value="design"
                className="bg-white dark:bg-gray-800 dark:text-gray-300"
              >
                Design
              </option>
              <option
                value="maintenance"
                className="bg-white dark:bg-gray-800 dark:text-gray-300"
              >
                Maintenance
              </option>
              <option
                value="installation"
                className="bg-white dark:bg-gray-800 dark:text-gray-300"
              >
                Installation
              </option>
            </select>
          </div>
        </div>

        {/* Text Area */}
        <div className="mt-4 border rounded-md p-2 focus-within:border-teal-500">
          <textarea
            required
            maxLength={5000}
            name="userQuery"
            aria-label="Your inquiry"
            rows={4}
            value={query.userQuery}
            onChange={handleChange}
            placeholder="Tell us more about your needs or questions.."
            className="min-w-0 w-full outline-none bg-transparent placeholder:text-gray-600 dark:placeholder:text-gray-300 resize-none"
          />
        </div>
        <div className="flex justify-end pt-4">
          <Button disabled={loading} text={loading ? "Sending..." : "Send Query"} />
        </div>
      </form>
    </div>
  );
};

export default QuerySec;
