import Image from "next/image";
import React from "react";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="text-white grid grid-cols-1 md:grid-cols-3 gap-8 bg-[#075b78] py-10 px-6 sm:px-10 lg:p-16 relative overflow-hidden [&>*]:min-w-0">
      <Image
        src={"/icons/footerillus.svg"}
        width={112}
        height={105}
        alt=""
        className="absolute -top-5 -right-2 md:w-[200px] -rotate-[135deg] md:top-56 md:rotate-0 "
      />
      <div className="">
        <h2 className="h1Text md:pb-2">About us</h2>
        <p className="pText md:pTextLg border-b border-white/30 py-2 text-white">
          Established in 2018, with 8+ years in business. Our founder brings 25+ years of IT industry experience.
        </p>
        <p className="pt-3 text-white">
          Copyright © 2027 IT Solutions & Consultancy. All rights reserved.
        </p>
      </div>
      <div>
        <h2 className="h1Text md:pb-2">Company links</h2>
        <ul className=" *:text-white space-y-2 py-2 *:cursor-pointer">
          <li className="pText md:pTextLg hover:text-white"><Link href="/">Home</Link></li>
          <li className="pText md:pTextLg hover:text-white"><Link href="/about">About us</Link></li>
          <li className="pText md:pTextLg hover:text-white"><Link href="/#Services">Services</Link></li>
          <li className="pText md:pTextLg hover:text-white"><Link href="/solar-panel-installation-faridabad">Solar enquiries</Link></li>
          <li className="pText md:pTextLg hover:text-white"><Link href="/contact">Contact us</Link></li>
        </ul>
      </div>
      <div>
        <h2 className="h1Text md:pb-2">Contact information</h2>
        <p className="pText md:pTextLg pt-2 text-white">
          Company Regd. Add -
        </p>
        <p className="pText md:pTextLg pt-2 text-white">
        B-210, Veer Complex, Green Field Colony, Faridabad, Haryana - 121010 (India){" "}
        </p>
        <p className=" pt-2 lowercase pText md:pTextLg text-white flex items-center">
          <MdEmail className="inline-flex size-6 mr-1 shrink-0" />
          <a href="mailto:mahesh.solanki@gmail.com" className="break-all">mahesh.solanki@gmail.com</a>
        </p>
        <p className="pt-2 lowercase pText md:pTextLg text-white flex items-center">
          <MdEmail className="inline-flex size-6 mr-1 shrink-0" />
          <a href="mailto:support@itsolutionconsultancy.in" className="break-all">support@itsolutionconsultancy.in</a>
        </p>
        <p className="pText md:pTextLg pt-2 text-white flex items-center">
          <FaPhone className="inline-flex size-5 mr-2" />
          <a href="tel:+919818646026">9818646026</a>
        </p>
        <p className="pText md:pTextLg pt-2 text-white flex items-center">
          <FaPhone className="inline-flex size-5 mr-2" />
          <a href="tel:+919319454804">9319454804</a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
