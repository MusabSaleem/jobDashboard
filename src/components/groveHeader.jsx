import React, { useState } from "react";
import { FaTiktok, FaInstagram, FaTwitter, FaSnapchatGhost } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import logo from '../assets/images/logo.png';
import backgroundImg from '../assets/images/featureBackground.png';

/**
 * Header component styled with Tailwind CSS
 * - Top bar: logo, social icons, login button, language selector
 * - Bottom bar: primary nav links
 * - Mobile: hamburger toggles stacked menu
 *
 * Requirements:
 *  - tailwindcss configured
 *  - react-icons installed: `npm i react-icons`
 */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    "DINE WITH US",
    "PLAN YOUR VISIT",
    "EVENTS",
    "VIEW GROVES MAP",
    "OUR STORY",
    "CONTACT US",
  ];

  return (
    <header className="w-full bg-cover text-white"  style={{ backgroundImage: `url(${backgroundImg})` }}>
      {/* Top bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <img src={logo} alt="The Groves Logo" className="h-20 w-auto" />

        {/* Right cluster (desktop) */}
        <div className="hidden items-center gap-6 md:flex">
          <div className="flex items-center gap-4 text-xl opacity-80">
            <FaTiktok className="cursor-pointer transition-opacity hover:opacity-100" />
            <FaInstagram className="cursor-pointer transition-opacity hover:opacity-100" />
            <FaTwitter className="cursor-pointer transition-opacity hover:opacity-100" />
            <FaSnapchatGhost className="cursor-pointer transition-opacity hover:opacity-100" />
          </div>

          <button
            type="button"
            className="rounded-full bg-yellow-600 px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-yellow-500"
          >
            Log in
          </button>

          <div className="flex cursor-pointer items-center gap-2">
            <span className="text-xl" role="img" aria-label="United Kingdom flag">
              🇬🇧
            </span>
            <span className="text-sm opacity-90">English</span>
            <IoIosArrowDown />
          </div>
        </div>

        {/* Hamburger (mobile) */}
        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 md:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
            <path fillRule="evenodd" d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Primary nav (desktop) */}
<nav className="border-y border-white/10 hidden md:block">
  <ul className="mx-auto flex max-w-7xl items-center justify-between gap-6 overflow-x-auto whitespace-nowrap px-4 py-3 text-xs tracking-[0.25em]">
    {navItems.map((item) => (
      <li key={item} className="px-2">
        <a
          href="#"
          className="opacity-90 transition-colors hover:text-yellow-400"
        >
          {item}
        </a>
      </li>
    ))}
  </ul>
</nav>

      {/* Mobile dropdown content */}
      {mobileOpen && (
        <div className="border-b border-white/10 px-4 pb-4 md:hidden">
          <div className="flex items-center gap-4 py-3 text-xl opacity-80">
            <FaTiktok />
            <FaInstagram />
            <FaTwitter />
            <FaSnapchatGhost />
          </div>

          <button
            type="button"
            className="mb-3 w-full rounded-full bg-yellow-600 px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-yellow-500"
          >
            Log in
          </button>

          <div className="mb-3 flex items-center gap-2">
            <span className="text-xl" role="img" aria-label="United Kingdom flag">
              🇬🇧
            </span>
            <span className="text-sm opacity-90">English</span>
            <IoIosArrowDown />
          </div>

          <ul className="space-y-2 pt-2 text-sm">
            {navItems.map((item) => (
              <li key={`m-${item}`}> 
                <a href="#" className="block rounded px-2 py-2 opacity-90 transition-colors hover:bg-white/10">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}