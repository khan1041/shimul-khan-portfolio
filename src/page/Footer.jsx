

import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';

const footerNav = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Backend', href: '#backend' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/khan1041',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shimul-khan-4836b02b5/',
    icon: Linkedin,
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-950 border-t border-gray-800/80 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand / Name */}
          <div className="text-center md:text-left">
            <a
              href="#hero"
              className="text-lg font-extrabold tracking-tight text-white hover:text-indigo-300 transition-colors"
            >
              Shimul <span className="text-indigo-400">Khan</span>
            </a>
            <p className="text-xs text-gray-500 mt-1">
              Full-Stack Developer & AI Automation Engineer
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {footerNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-400 hover:text-indigo-300 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                  className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-indigo-500/60 transition-colors"
                >
                  <IconComponent className="w-4 h-4" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-indigo-400 hover:text-white hover:border-indigo-500/60 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>
            © {currentYear}{' '}
            <span className="text-indigo-400 font-semibold">Shimul Khan</span>.
            All rights reserved.
          </p>
          <p>Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;