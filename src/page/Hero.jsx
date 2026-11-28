import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const customStyles = `
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .text-shimmer {
    background: linear-gradient(
      90deg,
      #818cf8 0%,
      #e0e7ff 35%,
      #ffffff 50%,
      #e0e7ff 65%,
      #818cf8 100%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 4.5s linear infinite;
  }

  @keyframes cloud-scroll {
    0% { background-position: 0 0; }
    100% { background-position: -200% 0; }
  }

  .cloud-animation {
    background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.12"/></svg>') repeat;
    background-size: 50% 50%;
    animation: cloud-scroll 60s linear infinite;
  }
`;

const Hero = () => {
  const avatarSrc =
    'https://res.cloudinary.com/dgzbxc1df/image/upload/v1761025510/music-app/song-images/s0v4xgb500ufftrqmsr3.png';
  const avatarAlt = 'Shimul Khan Avatar';

  return (
    <>
      <style>{customStyles}</style>

      <section
        id="hero"
        className="relative min-h-screen flex items-center bg-gray-950 pt-24 pb-16 overflow-hidden"
      >
        {/* Subtle Noise Layer */}
        <div
          className="absolute inset-0 z-0 opacity-35 cloud-animation pointer-events-none"
          aria-hidden="true"
        />

        {/* Ambient Glows */}
        <div
          className="absolute top-16 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-12 -right-24 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Main Content */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* LEFT SIDE: Headline & CTAs */}
          <div className="lg:w-3/5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Full-Stack Developer & Automation Engineer</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.12] tracking-tight">
              <span className="block text-shimmer">I Build Seamless</span>
              <span className="block mt-2 text-white">Digital Experiences.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              From scalable databases and backend APIs to high-converting web apps, I engineer practical systems combining modern full-stack development with AI workflow automation.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 transition-all"
              >
                <span>See Latest Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold rounded-xl bg-gray-900 text-gray-200 border border-gray-700 hover:border-indigo-500/60 hover:bg-gray-800 hover:text-white transition-all"
              >
                <span>Let's Talk</span>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Avatar */}
          <div className="lg:w-2/5 flex justify-center lg:justify-end">
            <div className="group relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-tr from-indigo-500/50 via-gray-800 to-violet-500/40 shadow-2xl shadow-indigo-500/15 transition-all duration-500">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-900">
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gray-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href="#contact"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold tracking-wider uppercase shadow-lg transition-transform group-hover:scale-105"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;