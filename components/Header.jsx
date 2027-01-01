"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { FaPhone } from "react-icons/fa6";
import DarkModeToggle from "./DarkModeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/#Services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#F2F2F2] dark:bg-gray-900 z-50 shadow-md">
      <div className="relative py-3 px-4 md:px-8 flex items-center justify-between gap-3">
        <Link href="/" aria-label="IT Solutions and Consultancy home" className="flex min-w-0 items-center gap-2 hover:no-underline">
          <Image src="/images/logoIT.png" width={50} height={45} alt="ITSC logo" className="shrink-0" sizes="50px" />
          <div>
            <p className="text-[#087399] dark:text-white font-bold text-base lg:text-lg">IT <span className="text-gray-700 dark:text-gray-300">Solutions &amp; Consultancy</span></p>
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">For all your IT needs</p>
          </div>
        </Link>
        <ul className="hidden lg:flex items-center gap-5">
          {links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
        </ul>
        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <a href="tel:+919818646026" aria-label="Call ITSC" className="inline-flex items-center gap-2 rounded-md p-2 text-darkBlue dark:text-white whitespace-nowrap"><FaPhone aria-hidden="true" /><span className="hidden md:inline">Call</span></a>
          <DarkModeToggle />
          <button type="button" aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(open => !open)} className="lg:hidden p-2 rounded-md bg-blue text-white flex items-center justify-center w-10 h-10">
            <Image src={isMenuOpen ? "/icons/close.svg" : "/icons/menu.svg"} width={24} height={24} alt="" />
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 shadow-md absolute top-full left-0 w-full z-40">
          <ul className="flex flex-col gap-4 p-5">
            {links.map(link => <li key={link.href}><Link href={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</Link></li>)}
            <li><a href="tel:+919818646026" aria-label="Call ITSC" className="inline-flex items-center gap-2"><FaPhone aria-hidden="true" /> Call</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
