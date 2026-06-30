import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "AI-Powered Mock Interview Platform",
      short_description:
        "An adaptive single-agent interview simulator with resume-aware questions, speech-to-text, live coding, and AI-generated performance scorecards.",
      technologies: ["React", "Express", "LangChain", "Groq", "Monaco"],
      github_url:
        "https://github.com/venu-gopal12/AI-Powered-Mock-Interview.git",
      live_url: "https://ai-powered-mock-interview-six.vercel.app/",
      featured: true,
      image: "/projects/mock-interviewer.png",
    },
    {
      id: 2,
      title: "ChessMasters — Real-Time Multiplayer Platform",
      short_description:
        "A real-time multiplayer chess platform with synchronized gameplay, role-based access, coach subscriptions, ELO tracking, and analytics.",
      technologies: [
        "React",
        "Node.js",
        "Socket.io",
        "MongoDB",
        "Redis",
      ],
      github_url: "https://github.com/venu-gopal12/ChessMasters",
      live_url: "https://chess-masters-gray.vercel.app/",
      featured: true,
      image: "/projects/chessmasters.png",
    },
    {
      id: 3,
      title: "PDF Chatbot AI — Document Q&A System",
      short_description:
        "A document Q&A application with asynchronous PDF ingestion, semantic search, context-aware follow-ups, and efficient resource caching.",
      technologies: [
        "Python",
        "Streamlit",
        "LangChain",
        "ChromaDB",
        "HuggingFace",
      ],
      github_url: "https://github.com/venu-gopal12/Pdf-ChatbotAI.git",
      featured: false,
      image: "/projects/ss.png",
    },
    {
      id: 4,
      title: "Trello-like Project Management Tool",
      short_description:
        "Full-stack Kanban board application replicating Trello's core functionality with drag-and-drop lists, card management, and rich task details.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      github_url: "https://github.com/venu-gopal12/trello-clone",
      featured: false,
      image: "/projects/trello-clone.png",
    },
    {
      id: 5,
      title: "ChatApp — Real-Time MERN Chat Application",
      short_description:
        "Real-time chat application with instant messaging, JWT authentication, online presence, and media sharing.",
      technologies: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
      github_url: "https://github.com/venu-gopal12/chat-app.git",
      featured: false,
      image: "/projects/chatapp.png",
    },
    {
      id: 6,
      title: "AI-Powered Resume Analyzer & Job Match Platform",
      short_description:
        "Backend-driven AI platform that analyzes resumes, matches jobs, and generates feedback using LLMs and REST APIs.",
      technologies: ["Node.js", "MongoDB", "REST APIs", "JWT", "Groq LLM"],
      github_url: "https://github.com/venu-gopal12/AI-Resume-Analyzer",
      live_url: "https://ai-resume-analyzer-eta-two.vercel.app/",
      featured: true,
      image: "/projects/resume-analyzer.png",
    },
  ];

  return (
    <section id="projects" className="scroll-mt-16 py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A selection of projects that showcase my technical skills and
              problem-solving abilities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-300 hover:shadow-2xl transition-all duration-300"
              >
                <div className="h-48 relative overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div
                      className="w-full h-full bg-gradient-to-br from-slate-800 via-emerald-900 to-slate-900"
                      role="img"
                      aria-label={`${project.title} preview`}
                    />
                  )}

                  <div className="absolute inset-0 bg-slate-900/40"></div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white/10">
                      {index + 1}
                    </span>
                  </div>

                  {project.featured && (
                    <span className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {project.short_description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                        <span className="text-sm font-medium">Code</span>
                      </a>
                    )}

                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span className="text-sm font-medium">Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
