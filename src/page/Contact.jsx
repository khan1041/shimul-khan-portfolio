import React, { useState } from 'react';
import { useOnScreen } from '../hook/useOnScreen';
import { Mail, Phone, Copy, Check, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    handle: 'shimul-khan',
    href: 'https://www.linkedin.com/in/shimul-khan-4836b02b5/',
    icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.366-4-3.297-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.77 7 2.457v6.778z',
  },
  {
    name: 'GitHub',
    handle: '@khan1041',
    href: 'https://github.com/khan1041',
    icon: 'M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.385.6.11.82-.257.82-.57 0-.28-.01-1.017-.015-1.983-3.342.723-4.042-1.61-4.042-1.61-.546-1.387-1.334-1.758-1.334-1.758-1.09-.745.083-.73.083-.73 1.205.084 1.838 1.238 1.838 1.238 1.07 1.833 2.809 1.303 3.492.997.108-.775.419-1.303.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.125-.303-.538-1.52.117-3.175 0 0 1.008-.32 3.3-.777 1.008-.276 2.07-.414 3.136-.419 1.066.005 2.128.143 3.136.419 2.292.457 3.3 0 3.3 0 .657 1.655.244 2.872.12 3.175.774.84 1.235 1.91 1.235 3.22 0 4.61-2.805 5.626-5.478 5.923.43.37.823 1.102.823 2.222 0 1.604-.015 2.894-.015 3.284 0 .315.216.69.828.57C20.565 21.8 24 17.302 24 12c0-6.627-5.373-12-12-12z',
  },
  {
    name: 'X (Twitter)',
    handle: '@SimulKhan380453',
    href: 'https://x.com/SimulKhan380453',
    icon: 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.791-1.574 2.155-2.723-.951.564-2.005.974-3.127 1.195-.89-.955-2.153-1.554-3.593-1.554-2.71 0-4.91 2.2-4.91 4.908 0 .385.044.755.127 1.111-4.085-.205-7.72-2.164-10.155-5.137-.423.727-.666 1.57-.666 2.474 0 1.698.86 3.199 2.17 4.076-.803-.025-1.561-.246-2.222-.614-.001.021-.001.043-.001.065 0 2.375 1.688 4.354 3.921 4.807-.411.112-.843.17-1.289.17-.315 0-.623-.03-.923-.088.625 1.942 2.438 3.364 4.577 3.404-1.683 1.32-3.804 2.108-6.096 2.108-.398 0-.791-.023-1.18-.069 2.17 1.397 4.757 2.21 7.55 2.21 9.057 0 14.01-7.498 14.01-14.01 0-.214-.005-.426-.014-.637.962-.693 1.799-1.568 2.46-2.553z',
  },
  {
    name: 'Facebook',
    handle: 'md.shimul.khan',
    href: 'https://www.facebook.com/md.shimul.khan.637950',
    icon: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z',
  },
];

const Contact = () => {
  const [headerRef, isHeaderVisible] = useOnScreen({ threshold: 0.1 });
  const [copied, setCopied] = useState(false);

  const email = 'skshimul79977007@gmail.com';
  const phone = '+880 1810411261';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-gray-950 relative overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        className="absolute top-16 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-24 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            isHeaderVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Connect with Me
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Available for full-stack development roles, AI automation projects, and technical collaborations.
          </p>
        </div>

        {/* Main Contact Card */}
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl bg-gray-900/90 border border-gray-800 shadow-xl p-6 sm:p-10">
            {/* Direct Contact Row (Email + Phone) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {/* Email Box */}
              <div className="rounded-xl bg-gray-950/80 border border-gray-800 hover:border-indigo-500/50 transition-colors p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-400 hover:text-white transition-colors"
                    title="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${email}`}
                  className="text-sm font-medium text-white hover:text-indigo-300 transition-colors break-all"
                >
                  {email}
                </a>
              </div>

              {/* Phone / WhatsApp Box */}
              <div className="rounded-xl bg-gray-950/80 border border-gray-800 hover:border-indigo-500/50 transition-colors p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    <Phone className="w-3.5 h-3.5" />
                    Phone / WhatsApp
                  </span>
                </div>
                <a
                  href="tel:+8801810411261"
                  className="text-sm font-semibold text-white hover:text-indigo-300 transition-colors"
                >
                  {phone}
                </a>
              </div>
            </div>

            {/* Social Profiles Grid */}
            <div className="pt-6 border-t border-gray-800/80">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider text-center mb-4">
                Social & Developer Profiles
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-4 py-3 rounded-xl bg-gray-950/70 border border-gray-800 hover:border-indigo-500/60 hover:bg-gray-800/70 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-indigo-400 group-hover:text-white group-hover:border-indigo-500/50 transition-colors">
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d={link.icon} />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                          {link.name}
                        </p>
                        <p className="text-xs text-gray-500">{link.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;