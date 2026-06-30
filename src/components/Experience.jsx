import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Software Development Intern',
      company: 'DOME',
      period: 'Jan 2026 - Jun 2026',
      description: [
        'Built five responsive, client-side React and TypeScript micro-apps ("cards") for the Dome platform across Android, iOS, and Web.',
        'Developed a movie access card with admin configuration, simulated payments, time-limited viewing passes, and support for direct video, Google Drive, and HLS playback.',
        'Created a persistent Sudoku game with difficulty-based scoring, hints, saved progress, leaderboards, keyboard controls, and host-aware light and dark themes.',
        'Engineered a knowledge-base chatbot using a Cloudflare Worker, OpenAI vector stores, PDF and Markdown ingestion, streamed answers, and real-time voice input.',
        'Delivered community-focused Lost & Found and AI Brainstorm cards with shared boards, filtering, voting, sharing, AI-generated plans, and member collaboration.',
        'Integrated Dome CardFS for shared and private data, SDK-based role and permission controls, and GitHub Actions release workflows for production deployment.',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Dome SDK',
        'Dome CardFS',
        'Cloudflare Workers',
        'OpenAI',
        'GitHub Actions',
      ],
    },
  ];

  return (
    <section id="experience" className="scroll-mt-16 py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Work Experience
            </h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600">
              My professional journey in software development.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-emerald-500"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 md:pl-20">
                  <div className="absolute left-[-8px] md:left-[24px] top-0 w-5 h-5 bg-emerald-500 rounded-full border-4 border-slate-50"></div>

                  <div className="bg-white rounded-xl p-8 shadow-md border border-slate-200 hover:shadow-xl hover:border-emerald-300 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-emerald-600 font-medium">
                          <Briefcase className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start text-slate-700">
                          <span className="text-emerald-500 mr-3 mt-1">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
