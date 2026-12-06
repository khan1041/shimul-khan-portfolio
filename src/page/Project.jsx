




import React from 'react';
import { useOnScreen } from '../hook/useOnScreen';
import { ExternalLink, Github } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'Autonomous AI Sales Swarm',
    description:
      'AI-powered multi-agent lead generation and automated cold outreach dashboard built with Next.js, Node.js, Express.js, MongoDB, and OpenRouter.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'OpenRouter'],
    liveLink: 'https://ai-lead-crm-hub.vercel.app/',
    githubLink: 'https://github.com/khan1041/ai-lead-crm-hub.git',
    imageUrl:
      'https://res.cloudinary.com/dgzbxc1df/image/upload/v1795889127/a13_mbrzmo.jpg',
    imageAlt: 'Screenshot of the Autonomous AI Sales Swarm dashboard',
  },
  {
    id: 2,
    title: 'ClientFlow Pay',
    description:
      'Full-stack Stripe checkout & AI onboarding system built with Next.js, TypeScript, Prisma, PostgreSQL, n8n, OpenAI, Gmail API, and GoHighLevel—automating AI onboarding plans, delayed HTML emails, and CRM sync.',
    tech: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'n8n',
      'OpenAI',
      'Stripe',
      'Tailwind CSS',
      'GoHighLevel',
    ],
    liveLink: 'https://clientflow-pay-hub.vercel.app/',
    githubLink: 'https://github.com/khan1041/clientflow-pay-hub.git',
    imageUrl:
      'https://res.cloudinary.com/dgzbxc1df/image/upload/v1795889679/a14_j6iy1d.jpg',
    imageAlt: 'Screenshot of the ClientFlow Pay platform',
  },
  {
    id: 3,
    title: 'Food App',
    description:
      'This is a food app. Here users can order food online and explore various types of recipes.',
    tech: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Clerk',
      'Tailwind CSS',
      'ImageKit',
    ],
    liveLink: 'https://our-food.vercel.app/',
    githubLink: 'https://github.com/khan1041/our-food.git',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf43HHkxMifdLowHlt8lH1uZoITAGDgEBBHw&s',
    imageAlt: 'Screenshot of the Food App',
  },
{
    id: 4,
    title: 'clinic-booking',
    description:
      'Next.js, TypeScript, MongoDB, and LangChain clinic triage chatbot and appointment booking portal with patient and admin workflows.',
    tech: [
      'Next.js',
      'TypeScript',
      'mongodb',
      'LangChain',
      'OpenAI',
      'node.js',
      'Tailwind CSS',
    ],
    liveLink: 'https://clinic-booking-sepia-three.vercel.app/',
    githubLink: 'https://github.com/khan1041/clinic-booking',
    imageUrl:
      'https://res.cloudinary.com/dgzbxc1df/image/upload/v1796558262/az_rboqor.jpg',
    imageAlt: 'Screenshot of the clinic-booking app',
  },







];

const Project = () => {
  const [headerRef, isHeaderVisible] = useOnScreen({ threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 bg-gray-950 relative overflow-hidden">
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
            My Work
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Latest Digital Creations
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Where full-stack engineering, workflow automation, and clean UI come together.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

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
        .delay-450 {
          transition-delay: 0.36s;
        }
      `}</style>
    </section>
  );
};

const ProjectCard = ({ project, index }) => {
  const [cardRef, isCardVisible] = useOnScreen({ threshold: 0.2 });

  const staggerDelayClass = [
    'delay-0',
    'delay-150',
    'delay-300',
    'delay-450',
  ][index % 4];

  return (
    <article
      ref={cardRef}
      className={`group flex flex-col h-full rounded-2xl bg-gray-900/90 border border-gray-800 hover:border-indigo-500/60 shadow-lg hover:shadow-indigo-500/15 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden card-animation ${staggerDelayClass} ${
        isCardVisible ? 'is-visible' : ''
      }`}
    >
      {/* Thumbnail */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-800 border-b border-gray-800/80">
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-indigo-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-gray-400 leading-relaxed mb-5 line-clamp-4">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((item) => (
            <span
              key={item}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-gray-800/90 text-indigo-300 border border-gray-700/80"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Action Buttons (Live Demo + GitHub) */}
        <div className="mt-auto pt-3 border-t border-gray-800/80 flex items-center gap-3">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}

          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-xl bg-gray-800 text-gray-200 border border-gray-700 hover:bg-gray-700 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Project;