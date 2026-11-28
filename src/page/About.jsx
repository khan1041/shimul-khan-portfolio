import React from 'react';
import { useOnScreen } from '../hook/useOnScreen';
import { Code, Sparkles, Mail, ArrowRight } from 'lucide-react';

export default function About() {
  const [headerRef, isHeaderVisible] = useOnScreen({ threshold: 0.1 });
  const [cardRef, isCardVisible] = useOnScreen({ threshold: 0.15 });

  const name = 'Shimul Khan';
  const email = 'skshimul79977007@gmail.com';

  const techStack = [
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'Express',
    'MongoDB',
    'PostgreSQL',
    'Prisma',
    'Redis',
    'Tailwind CSS',
    'n8n',
    'GoHighLevel',
    'OpenAI',
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-gray-950 relative overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        className="absolute top-20 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -right-24 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none"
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
            About Me
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Engineering Systems & Automations
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Combining full-stack web development, AI workflows, and CRM integrations to solve real business problems.
          </p>
        </div>

        {/* Main About Card */}
        <div
          ref={cardRef}
          className={`max-w-4xl mx-auto rounded-2xl bg-gray-900/90 border border-gray-800 shadow-xl p-6 sm:p-10 transition-all duration-700 ease-out ${
            isCardVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <h3 className="sr-only">About {name}</h3>

          <div className="space-y-8">
            {/* Professional Summary */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Professional Summary</span>
              </div>

              <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                I am a Full-Stack Developer and Automation Engineer specializing in Next.js, TypeScript, Node.js, Express, MongoDB, and PostgreSQL alongside n8n and GoHighLevel (GHL). I bridge reliable backend and frontend engineering with AI integrations, webhooks, and workflow automation to build conversion-focused funnels, autonomous lead pipelines, and clean web applications.
              </p>
            </div>

            {/* Tech Stack Expertise */}
            <div className="pt-6 border-t border-gray-800/80">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-4">
                <Code className="w-4 h-4" />
                <span>Tech Stack & Tools</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg bg-gray-800/90 text-indigo-300 border border-gray-700/80 hover:border-indigo-500/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Action Footer */}
            <div className="pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-indigo-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>{email}</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}