import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: 1, text: 'Home', href: '#hero' },
  { id: 2, text: 'About', href: '#about' },
  { id: 3, text: 'Projects', href: '#projects' },
  { id: 4, text: 'Backend', href: '#backend' },
  { id: 5, text: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleNav = () => {
    setNav((prev) => !prev);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-950/90 backdrop-blur-md border-b border-gray-800/80 shadow-lg'
          : 'bg-gray-950/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-white hover:text-indigo-300 transition-colors"
        >
          Shimul <span className="text-indigo-400">Khan</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm font-medium text-gray-300 hover:text-indigo-400 transition-colors"
            >
              {item.text}
            </a>
          ))}

          <a
            href="#contact"
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={handleNav}
          aria-label={nav ? 'Close menu' : 'Open menu'}
          aria-expanded={nav}
          className="md:hidden z-50 p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-200 hover:text-white hover:border-indigo-500/60 transition-colors"
        >
          {nav ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-gray-950/98 backdrop-blur-lg transition-all duration-300 flex flex-col justify-center items-center px-6 ${
          nav
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <a
          href="#hero"
          onClick={handleNav}
          className="text-2xl font-extrabold text-white mb-10"
        >
          Shimul <span className="text-indigo-400">Khan</span>
        </a>

        <ul className="w-full max-w-sm flex flex-col items-center gap-3">
          {navItems.map((item) => (
            <li key={item.id} className="w-full text-center">
              <a
                href={item.href}
                onClick={handleNav}
                className="block w-full py-3.5 text-lg font-semibold text-gray-300 hover:text-indigo-400 border-b border-gray-800/80 transition-colors"
              >
                {item.text}
              </a>
            </li>
          ))}

          <li className="w-full pt-4">
            <a
              href="#contact"
              onClick={handleNav}
              className="block w-full text-center py-3.5 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;