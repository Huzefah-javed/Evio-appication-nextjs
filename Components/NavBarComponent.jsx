"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Properties', path: '/properties' },
  { name: 'Services', path: '/services' },
  { name: 'Blogs', path: '/blogs' },
];

export const NavbarComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <header className="bg-[#001F3F] flex w-full fixed top-0 z-50 justify-between items-center md:px-7 px-3 py-4">
      <div className="logo flex items-center">
        <Image 
          src="/logo.png" 
          alt="Logo" 
          width={100} 
          height={40} 
          className="lg:w-24 md:w-20 w-16 h-auto"
          priority 
        />
      </div>

      <nav className="hidden md:flex md:gap-8 lg:gap-12 tracking-wider font-medium capitalize">
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            href={link.path} 
            className={`transition-colors duration-300 font-medium ${
              isActive(link.path) ? "text-amber-500" : "text-white hover:text-amber-500"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <Link 
        href="/contact" 
        className={`hidden md:block rounded-full px-10 py-3 linearGrd text-white transition-all ${
          isActive("/contact") ? 'opacity-80 ring-2 ring-amber-500' : 'hover:opacity-90'
        }`}
      >
        Contact
      </Link>

      <button
        className="md:hidden block text-white cursor-pointer focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Dropdown Navigation */}
      <div
        className={`absolute top-[64px] left-0 z-40 w-full bg-white shadow-md text-base font-semibold flex flex-col md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-2"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            onClick={() => setIsOpen(false)} 
            className={`transition-colors duration-300 h-11 flex items-center border-b border-gray-300 sm:px-10 px-6 w-full ${
              isActive(link.path) ? "text-amber-500 bg-gray-50" : "text-gray-800 hover:bg-gray-50"
            }`}
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setIsOpen(false)}
          className={`text-left font-semibold sm:px-10 px-6 w-full py-4 border-b border-gray-300 ${
            isActive("/contact") ? "text-amber-500 bg-gray-50" : "text-gray-800 hover:bg-gray-50"
          }`}
        >
          Contact
        </Link>
      </div>
    </header>
  );
};