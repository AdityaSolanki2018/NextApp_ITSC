import React from "react";
import Conatiner from "../Container";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";

const AboutSec = () => {
  return (
    <div id="About" className="min-w-0 w-full max-w-[920px] text-center lg:text-left">
      <Conatiner
        title={"About us"}
        h2={
          <ul>
            <li className="my-3">
              At <Link href={"/about"}>IT Solutions and Consultancy</Link>, our
              mission is to help your business go digital by providing reliable IT services.
            </li>
            <li className="mb-3">
              We transform your business by providing the best security, networking and server support.
            </li>
          </ul>
        }
        h1={
          <span>
            Powering <span className="text-[#087399] dark:text-lightBlue"> businesses, </span>
            towards a brighter tomorrow
          </span>
        }
        textAllign={"text-center lg:text-start break-words"}
      />
      <Link href="/about" className="inline-flex items-center gap-2 rounded-md bg-[#087da3] px-5 py-2 text-white">
        More about us <FaArrowRightLong aria-hidden="true" className="size-5" />
      </Link>
    </div>
  );
};

export default AboutSec;
