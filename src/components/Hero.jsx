import { Download, Github, Linkedin, Mail, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-6 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-400">
              Open to Full-Time Software Engineering Roles
            </span>
          </div>

          {/* NAME (MOST IMPORTANT) */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-emerald-100 to-emerald-200 bg-clip-text text-transparent">
            Venu Gopal Reddy
          </h1>

          {/* ROLE */}
          <h2 className="text-xl md:text-2xl text-emerald-400 font-medium mb-6">
            Software Engineer | Full-Stack & GenAI
          </h2>

          {/* DESCRIPTION */}
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-3xl mx-auto">
            I build scalable, high-performance web applications using{" "}
            <span className="text-white">React</span>,{" "}
            <span className="text-white">Node.js</span>, and real-time technologies.
            Computer Science undergraduate at IIIT Sri City with strong foundations
            in DSA and system design basics.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#projects"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-lg font-medium transition-all hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download="Venu_Gopal_Reddy_Resume.pdf"
              className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-slate-900 px-8 py-3 rounded-lg font-medium transition-all hover:scale-105"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-8 py-3 rounded-lg font-medium transition-all hover:scale-105"
            >
              Get in Touch
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://github.com/venu-gopal12"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/beereddy-venugopalreddy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=beereddyvenugopalreddy2@gmail.com&su=Portfolio Contact&body=Hi Venu,%0D%0A%0D%0AI came across your portfolio and would like to connect.`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-slate-400 hover:text-emerald-400 transition-colors"
>
  <Mail className="w-6 h-6" />
</a>

          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
    </section>
  );
}
