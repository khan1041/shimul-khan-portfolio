import React from 'react';
import { useOnScreen } from '../hook/useOnScreen';
import { Github, Server } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'Real-Time Chat Application',
    description:
      'Real-time chat backend where users can join chat rooms, exchange messages, and track online presence.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'REST API', 'JWT'],
    backendLink: 'https://github.com/khan1041/chatapp-Backend1-',
    imageUrl:
      'https://user-images.githubusercontent.com/72182045/171355892-97404d20-c193-433e-be87-6ba4b6d71a94.png',
    imageAlt: 'Screenshot of the Real-Time Chat Application',
  },
  {
    id: 2,
    title: 'Blog App with Microservices',
    description:
      'Scalable blog backend built with microservices architecture, supporting authentication, post management, and comments.',
    tech: [
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'Docker',
      'JWT',
      'Cloudinary',
    ],
    backendLink: 'https://github.com/khan1041/blogapp-Project',
    imageUrl:
      'https://uizard.io/static/4fd2dd7dc0a4316083d5d99f23abd46e/a8e47/f1493f3a7c6238f4d6e905b821b997717a926e5f-1440x835.png',
    imageAlt: 'Screenshot of the Blog App interface',
  },
  {
    id: 3,
    title: 'Scalable Spotify Clone Backend',
    description:
      'Scalable music streaming backend with authentication, playlists, and social features using a microservices architecture.',
    tech: [
      'Node.js',
      'TypeScript',
      'MongoDB',
      'PostgreSQL',
      'Redis',
      'Docker',
      'JWT',
    ],
    backendLink: 'https://github.com/khan1041/Spotify-Clone',
    imageUrl:
      'https://cdn.dribbble.com/userupload/16479102/file/original-8b10a17be488db500811c98fe289f1b3.png?resize=400x0',
    imageAlt: 'Preview of the Spotify Clone project',
  },
  {
    id: 4,
    title: 'Facebook Clone Backend',
    description:
      'Social media backend supporting user profiles, posts, likes, and comments with media upload handling.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Multer', 'Cloudinary', 'JWT'],
    backendLink: 'https://github.com/khan1041/facebookClone-back-end-',
    imageUrl:
      'https://repository-images.githubusercontent.com/468994605/34557c70-825d-443d-b67e-a054bfd513f1',
    imageAlt: 'Preview of the Facebook Clone backend repository',
  },
  {
    id: 5,
    title: 'Voting App Backend',
    description:
      'Backend API for a voting application enabling users to create polls, manage options, and cast votes securely.',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'REST API'],
    backendLink: 'https://github.com/khan1041/voteing-app-Back-end-',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsOYa4N0s0UnMx5w3pOMN9J3BWkjJ-nh5iUA&s',
    imageAlt: 'Preview of the Voting App backend project',
  },
];

const BackendProject = () => {
  const [headerRef, isHeaderVisible] = useOnScreen({ threshold: 0.1 });

  return (
    <section
      id="backend"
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

      {/* Content Container */}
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
            APIs & System Architecture
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            My Backend Projects
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Scalable REST APIs, real-time sockets, authentication systems, and microservices built for reliability.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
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
      <div className="relative h-44 w-full overflow-hidden bg-gray-800 border-b border-gray-800/80">
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-400 uppercase tracking-wider mb-2">
          <Server className="w-3.5 h-3.5" />
          <span>Backend Service</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-indigo-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-grow">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-gray-800/90 text-indigo-300 border border-gray-700/80"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Backend GitHub Button */}
        {project.backendLink && (
          <div className="mt-auto pt-3 border-t border-gray-800/80">
            <a
              href={project.backendLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-gray-800 text-gray-200 border border-gray-700 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Backend on GitHub</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
};

export default BackendProject;