import { Code2,
  Activity,
  Gauge,
  Users2, } from "lucide-react";

export default function About() {
  const highlights = [
  {
    icon: Code2, // Best fit for clean code & architecture
    title: "Clean & Scalable Code",
    description:
      "Component-driven architecture with strong emphasis on readability, reusability, and long-term maintainability.",
  },
  {
    icon: Activity, // Represents live / real-time systems
    title: "Real-Time Systems",
    description:
      "Practical experience building real-time features using WebSockets, efficient state synchronization, and low-latency communication.",
  },
  {
    icon: Gauge, // Clearly conveys performance & speed
    title: "Performance Optimization",
    description:
      "Improved React rendering efficiency, optimized API response times, and enhanced real-time user interactions.",
  },
  {
    icon: Users2, // Better collaboration/teamwork symbolism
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

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-xl hover:border-emerald-300 transition-all"
                >
                  <Icon className="w-10 h-10 text-emerald-500 mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
