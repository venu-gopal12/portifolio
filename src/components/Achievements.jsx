import { Trophy, Code, GraduationCap, Award, Star } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: "Global Rank 436",
      organization: "LeetCode Biweekly Contest 180",
      description: "Secured a top 1.3% rank out of 34,000+ participants globally.",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10"
    },
    {
      icon: Code,
      title: "Algorithmic Proficiency",
      organization: "LeetCode & GeeksforGeeks",
      description: "Successfully solved over 350+ data structures and algorithms problems using Java.",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      organization: "JEE Mains",
      description: "Secured 97.5 percentile, placing in the top 2.5% among 1 million+ candidates.",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10"
    },
    {
      icon: Award,
      title: "Developer Certification",
      organization: "GeeksforGeeks",
      description: "Earned comprehensive certification in Full Stack Web Development (2024).",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: Star,
      title: "Decoration Team Co-Lead",
      organization: "Abhisarga 2025",
      description: "Leadership role for the Annual Techno-Cultural Fest of Indian Institute of Information Technology (IIIT) Sri City.",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Achievements & Extracurriculars
            </h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A highlight of my competitive programming milestones, academic results, and leadership roles.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-emerald-300 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-4 rounded-xl ${item.bgColor} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-8 h-8 ${item.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-emerald-600 font-medium mb-3">{item.organization}</p>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
