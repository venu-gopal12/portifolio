import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
  {
    id: 1,
    title: "AI-Powered Mock Interview Platform",
    short_description:
      "A Multi-Agent, Full-Stack MERN Application with RAG and Live Code Execution to simulate technical interviews.",
    technologies: ["React", "Node.js", "MongoDB", "LangChain", "Monaco"],
    github_url: "https://github.com/venu-gopal12/AI-Powered-Mock-Interview.git",
    live_url: "https://ai-powered-mock-interview-six.vercel.app/",
    featured: true,
    image: "/projects/mock-interviewer.png",
  },
  {
    id: 2,
    title: "AI-Powered Resume Analyzer & Job Match Platform",
    short_description:
      "Backend-driven AI platform that analyzes resumes, matches jobs, and generates feedback using LLMs and REST APIs.",
    technologies: ["Node.js", "MongoDB", "REST APIs", "JWT", "Groq LLM"],
    github_url: "https://github.com/venu-gopal12/AI-Resume-Analyzer",
    live_url: "https://ai-resume-analyzer-eta-two.vercel.app/",
    featured: true,
    image: "/projects/resume-analyzer.png",
  },
  {
    id: 3,
    title: "ChessMasters — Real-Time Multiplayer Platform",
    short_description:
      "Real-time multiplayer chess platform supporting 30+ concurrent users with low-latency gameplay using WebSockets.",
    technologies: ["React 18", "Node.js", "Socket.io", "MongoDB"],
    github_url: "https://github.com/venu-gopal12/ChessMasters",
    live_url: "https://chess-masters.vercel.app/",
    featured: true,
    image: "/projects/chessmasters.png",
  },
  {
    id: 4,
    title: "Trello-like Project Management Tool",
    short_description:
      "Full-stack Kanban board application replicating Trello's core functionality with drag-and-drop lists, card management, and rich task details.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    github_url: "https://github.com/venu-gopal12/trello-clone",
    // live_url: "https://trello-clone-venu.vercel.app/",
    featured: false,
    image: "/projects/trello-clone.png",
  },
  {
    id: 5,
    title: "PDF Chatbot AI — Document Q&A System",
    short_description:
      "AI-powered chatbot that enables users to upload PDFs and ask contextual questions using embeddings and LLMs.",
    technologies: ["Python", "LangChain", "FAISS", "LLM", "Streamlit"],
    github_url: "https://github.com/venu-gopal12/Pdf-ChatbotAI.git",
    // live_url: "https://pdf-chatbot-venu.streamlit.app/",
    featured: false,
    image: "/projects/pdf-chatbot.png",
  },
  {
    id: 6,
    title: "ChatApp — Real-Time MERN Chat Application",
    short_description:
      "Real-time chat application with instant messaging, JWT authentication, online presence, and media sharing.",
    technologies: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
    github_url: "https://github.com/venu-gopal12/chat-app.git",
    // live_url: "https://chat-app-venu.vercel.app/",
    featured: false,
    image: "/projects/chatapp.png",
  },
];


  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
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

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-300 hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-slate-900/40"></div>

                  {/* Index Number */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white/10">
                      {index + 1}
                    </span>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <span className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {project.short_description}
                  </p>

                  {/* Tech Stack */}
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

                  {/* Links */}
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
