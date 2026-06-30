import { Code, Database, Cloud, Wrench, Brain, Layout } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
  {
    icon: Code,
    title: "Languages",
    skills: ["Java", "JavaScript (ES6+)", "TypeScript", "Python", "SQL"],
  },
  {
    icon: Layout,
    title: "Frontend",
    skills: [
      "React 18",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    icon: Database,
    title: "Backend & Databases",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.io",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "JWT Authentication",
    ],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    skills: [
      "LangChain",
      "Groq LLM",
      "FAISS",
      "NLP Basics",
      "Streamlit",
    ],
  },
  {
    icon: Cloud,
    title: "Deployment & CI/CD",
    skills: [
      "GitHub Actions",
      "CI/CD Pipelines",
      "Vercel",
      "Render",
      "Cloudinary",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Others",
    skills: [
      "Git & GitHub",
      "Postman",
      "Swagger",
      "Vite",
      "Monaco Editor",
    ],
  },
];


  return (
    <section id="skills" className="scroll-mt-16 py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & Expertise
            </h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              A comprehensive toolkit built through years of hands-on experience and continuous learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-emerald-500 transition-all hover:shadow-2xl hover:shadow-emerald-500/10"
              >
                <category.icon className="w-10 h-10 text-emerald-400 mb-4" />
                <h3 className="text-xl font-bold mb-6">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-lg text-sm hover:bg-emerald-500/20 hover:text-emerald-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
