import { Activity, Code2, Gauge, Users2 } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Clean & Scalable Code",
      description:
        "Component-driven architecture with strong emphasis on readability, reusability, and long-term maintainability.",
    },
    {
      icon: Activity,
      title: "Real-Time Systems",
      description:
        "Practical experience building real-time features using WebSockets, efficient state synchronization, and low-latency communication.",
    },
    {
      icon: Gauge,
      title: "Performance Optimization",
      description:
        "Improved React rendering efficiency, optimized API response times, and enhanced real-time user interactions.",
    },
    {
      icon: Users2,
      title: "Team Collaboration",
      description:
        "Experienced in Git-based workflows, peer code reviews, and agile development environments.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto"></div>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                I’m a Software Development Engineer focused on building production-ready web applications with strong attention to performance, scalability, and code quality.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                I enjoy working across the stack — from designing reusable React components to building backend services and real-time communication systems using WebSockets.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                I actively practice DSA, follow clean coding principles, and continuously improve my skills through projects and competitive problem solving.
              </p>
            </div>

            {/* Quick Facts */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Quick Facts
              </h3>
              <ul className="space-y-4">
                {[
                  "B.Tech CSE @ IIIT Sri City (2022–2026)",
                  "Strong in React 18, Redux Toolkit, and modern frontend tooling",
                  "Experience building real-time applications using Socket.io",
                  "Backend APIs with Node.js, Express, MongoDB",
                  "Solved 300+ DSA problems (Java, Python)",
                  "Experience with CI/CD and cloud deployments"
                ].map((fact, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-emerald-500 mr-3 font-bold">▹</span>
                    <span className="text-slate-700">{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;

              return (
                <article
                  key={highlight.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">
                    {highlight.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {highlight.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
