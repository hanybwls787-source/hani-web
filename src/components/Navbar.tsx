'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import { GiClothes } from 'react-icons/gi';

const navLinks = [
  { href: '/', label: 'البيت' },
  { href: '/clothes', label: 'الملابس' },
  { href: '/contact', label: 'تواصل' },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 navbar-blur ${
        scrolled
          ? 'dark:bg-gray-900/95 bg-white/95 shadow-2xl shadow-black/20'
          : 'dark:bg-gray-900/80 bg-white/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <GiClothes className="text-white text-xl" />
            </div>
            <span className="text-lg font-bold gold-text hidden sm:block">شياكه للملابس</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-semibold text-base transition-all duration-300 relative group ${
                  pathname === link.href
                    ? 'text-yellow-500'
                    : 'dark:text-gray-200 text-gray-700 hover:text-yellow-500'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 right-0 h-0.5 bg-yellow-500 transition-all duration-300 ${
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full dark:bg-gray-800 bg-gray-100 flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-md"
                aria-label="تبديل الوضع"
              >
                {theme === 'dark' ? (
                  <FaSun className="text-yellow-400 text-lg" />
                ) : (
                  <FaMoon className="text-gray-600 text-lg" />
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 rounded-full dark:bg-gray-800 bg-gray-100 flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-md"
              aria-label="القائمة"
            >
              {menuOpen ? (
                <FaTimes className="dark:text-white text-gray-800 text-lg" />
              ) : (
                <FaBars className="dark:text-white text-gray-800 text-lg" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden slide-down dark:bg-gray-900/98 bg-white/98 border-t dark:border-gray-700 border-gray-200 shadow-2xl">
          <div className="px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold text-center transition-all duration-300 ${
                  pathname === link.href
                    ? 'bg-yellow-500 text-white shadow-lg'
                    : 'dark:text-gray-200 text-gray-700 dark:hover:bg-gray-800 hover:bg-gray-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
