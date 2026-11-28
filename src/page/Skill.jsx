import React from 'react';
import { useOnScreen } from '../hook/useOnScreen';
import { Layers, Server, Workflow } from 'lucide-react';

const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend & Full-Stack',
    subtitle: 'Modern UI, React ecosystems, and full-stack web apps',
    icon: Layers,
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'REST APIs, authentication, caching, and relational/NoSQL data',
    icon: Server,
    skills: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'Prisma',
      'Redis',
    ],
  },
  {
    id: 'automation',
    title: 'Automation & AI Systems',
    subtitle: 'Workflow orchestration, CRM funnels, and AI-powered pipelines',
    icon: Workflow,
    skills: [
      'n8n',
      'GoHighLevel',
      'OpenAI',
      'OpenRouter',
      'Webhooks & APIs',
      'Git & GitHub',
    ],
  },
];

const Skill = () => {
  const [headerRef, isHeaderVisible] = useOnScreen({ threshold: 0.1 });

  return (
    <section
      id="skills"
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
          className={`text-center mb-16 transition-all duration-700 ease-out ${
            isHeaderVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase mb-3">
            Technical Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Core Skills & Stack
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Technologies and automation tools I use to build scalable web applications and streamline business workflows.
          </p>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <SkillGroupCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </div>

      {/* Scroll Reveal Styles */}
      <style jsx>{`
        .card-animation {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .card-animation.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-0 {
          transition-delay: 0s;
        }
        .delay-150 {
          transition-delay: 0.12s;
        }
        .delay-300 {
          transition-delay: 0.24s;
        }
      `}</style>
    </section>
  );
};

const SkillGroupCard = ({ group, index }) => {
  const [cardRef, isCardVisible] = useOnScreen({ threshold: 0.2 });
  const IconComponent = group.icon;

  const staggerDelayClass = ['delay-0', 'delay-150', 'delay-300'][index % 3];

  return (
    <article
      ref={cardRef}
      className={`group flex flex-col h-full rounded-2xl bg-gray-900/90 border border-gray-800 hover:border-indigo-500/60 shadow-lg hover:shadow-indigo-500/15 hover:-translate-y-1.5 transition-all duration-300 p-6 sm:p-7 card-animation ${staggerDelayClass} ${
        isCardVisible ? 'is-visible' : ''
      }`}
    >
      {/* Card Header */}
      <div className="flex items-start gap-3.5 mb-4">
        <div className="p-2.5 rounded-xl bg-indigo-950/80 border border-indigo-500/30 text-indigo-400">
          <IconComponent className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
            {group.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
            {group.subtitle}
          </p>
        </div>
      </div>

      {/* Skills Pills */}
      <div className="mt-4 pt-4 border-t border-gray-800/80 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg bg-gray-800/90 text-indigo-300 border border-gray-700/80 hover:border-indigo-500/50 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
};

export default Skill;