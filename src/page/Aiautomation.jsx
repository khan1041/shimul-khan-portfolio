import React from 'react';
import { useOnScreen } from '../hook/useOnScreen';
import { Workflow, Sparkles } from 'lucide-react';

// --- Automation Services Data ---
const projectsGHL = [
  {
    id: 1,
    title: 'Funnel Design & Lead Generation',
    stack: 'GoHighLevel',
    description:
      'Custom landing pages engineered for optimal conversion pathways and high-intent customer acquisition.',
  },
  {
    id: 2,
    title: 'Appointment Scheduler',
    stack: 'GoHighLevel',
    description:
      'Automated booking systems syncing availability and minimizing friction for inbound prospects.',
  },
  {
    id: 3,
    title: 'Calendar Integration',
    stack: 'GoHighLevel',
    description:
      'Deep calendar synchronization across internal systems to streamline client appointments and reminders.',
  },
  {
    id: 4,
    title: 'Email & SMS Marketing Automation',
    stack: 'GoHighLevel',
    description:
      'Multi-channel nurturing sequences with smart triggers that follow up with leads instantly.',
  },
  {
    id: 5,
    title: 'Personal Blog CMS',
    stack: 'GoHighLevel',
    description:
      'Content management structure mapped natively inside business operations and marketing pipelines.',
  },
];

const projectsN8N = [
  {
    id: 1,
    title: 'Messenger Automation',
    stack: 'n8n + AI',
    description:
      'Node-based conversation flows managing instant chat replies and routing hot prospects seamlessly.',
  },
  {
    id: 2,
    title: 'Email Marketing Automation',
    stack: 'n8n + AI',
    description:
      'Data-driven dynamic routing and personalized follow-up workflows running without rigid platform limits.',
  },
  {
    id: 3,
    title: 'WhatsApp Marketing Automation',
    stack: 'n8n + AI',
    description:
      'Automated messaging workflows using API hooks to send instant updates, confirmations, and alerts.',
  },
  {
    id: 4,
    title: 'Newsletter Automation',
    stack: 'n8n + AI',
    description:
      'Automated content aggregation and formatting pipelines delivering regular curated updates.',
  },
  {
    id: 5,
    title: 'Lead Generation Engines',
    stack: 'n8n + AI',
    description:
      'Automated lead collection, enrichment, and clean CRM syncing so sales teams focus on closing.',
  },
  {
    id: 6,
    title: 'AI Voice & Chat Assistants',
    stack: 'n8n + AI',
    description:
      'LLM-powered voice and chat workflows turning customer inquiries into structured actions and booked leads.',
  },
];

const AIAutomation = () => {
  const [headerRef1, isHeaderVisible1] = useOnScreen({ threshold: 0.1 });
  const [headerRef2, isHeaderVisible2] = useOnScreen({ threshold: 0.1 });

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-gray-950 relative overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        className="absolute top-20 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 -right-24 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* --- SECTION 1: GoHighLevel Automation Services --- */}
        <div
          ref={headerRef1}
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            isHeaderVisible1
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase mb-3">
            Automation Services
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            GoHighLevel Systems
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Custom CRM pipelines, conversion funnels, and automated follow-up systems built as tailored services for growing businesses.
          </p>
        </div>

        {/* GHL Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-24">
          {projectsGHL.map((service, index) => (
            <AutomationCard
              key={`ghl-${service.id}`}
              service={service}
              index={index}
              variant="ghl"
            />
          ))}
        </div>

        {/* --- SECTION 2: N8N & AI Workflow Services --- */}
        <div
          ref={headerRef2}
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            isHeaderVisible2
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold text-indigo-400 tracking-[0.2em] uppercase mb-3">
            Custom AI & Workflow Solutions
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4">
            N8N & AI Workflows
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            End-to-end workflow automation and AI agent services connecting APIs, CRMs, and messaging channels to eliminate manual work.
          </p>
        </div>

        {/* N8N Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsN8N.map((service, index) => (
            <AutomationCard
              key={`n8n-${service.id}`}
              service={service}
              index={index}
              variant="n8n"
            />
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

// --- Sub-Component for Automation Service Card ---
const AutomationCard = ({ service, index, variant }) => {
  const [cardRef, isCardVisible] = useOnScreen({ threshold: 0.2 });

  const staggerDelayClass = [
    'delay-0',
    'delay-150',
    'delay-300',
    'delay-450',
  ][index % 4];

  const isAI = variant === 'n8n';

  return (
    <article
      ref={cardRef}
      className={`group flex flex-col h-full rounded-2xl bg-gray-900/90 border border-gray-800 hover:border-indigo-500/60 shadow-lg hover:shadow-indigo-500/15 hover:-translate-y-1.5 transition-all duration-300 p-6 card-animation ${staggerDelayClass} ${
        isCardVisible ? 'is-visible' : ''
      }`}
    >
      {/* Top Badge & Service Label */}
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-md bg-gray-800/90 text-indigo-300 border border-gray-700/80 uppercase tracking-wider">
          {isAI ? (
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          ) : (
            <Workflow className="w-3.5 h-3.5 text-indigo-400" />
          )}
          {service.stack}
        </span>

        <span className="text-[11px] font-medium text-gray-400">
          Custom Service
        </span>
      </div>

      {/* Service Title */}
      <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-indigo-300 transition-colors">
        {service.title}
      </h3>

      {/* Service Description */}
      <p className="text-sm text-gray-400 leading-relaxed flex-grow">
        {service.description}
      </p>

      {/* Bottom Accent Line */}
      <div className="mt-6 pt-3.5 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
        <span>Tailored Setup & Integration</span>
        <span className="text-indigo-400 font-medium group-hover:translate-x-0.5 transition-transform">
          Available →
        </span>
      </div>
    </article>
  );
};

export default AIAutomation;