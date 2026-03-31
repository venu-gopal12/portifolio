import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Software Development Intern',
      company: 'Tech Company / Startup',
      period: 'Summer 2024',
      description: [
        'Developed full-stack features using React and Node.js for the core product',
        'Optimized database queries, reducing API response time by over 30%',
        'Built real-time communication modules using WebSockets',
        'Collaborated with the team via agile methodologies and Git workflows',
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    },
    {
      title: 'Open Source Contributor',
      company: 'Various Repositories',
      period: '2023 - Present',
      description: [
        'Contributed code to multiple open-source web and AI tooling projects',
        'Resolved critical bugs and improved component structure for better reusability',
        'Wrote comprehensive technical documentation and usage guides',
      ],
      technologies: ['JavaScript', 'Python', 'Git', 'GitHub'],
    },
    {
      title: 'Technical Lead',
      company: 'University Coding Club',
      period: '2022 - Present',
      description: [
        'Mentored juniors in Data Structures, Algorithms, and System Design',
        'Organized coding workshops and hackathons for over 100+ attendees',
        'Developed the club website and managed technical infrastructure',
      ],
      technologies: ['React', 'Tailwind CSS', 'Vercel'],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-slate-50">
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
