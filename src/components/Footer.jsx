import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">
                Software Development Engineer
              </h3>
              <p className="text-slate-400">
                Building scalable web applications, one problem at a time.
              </p>
            </div>

            <div className="flex items-center gap-6">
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
                href="mailto:beereddyvenugopalreddy2@gmail.com"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
            <p className="flex items-center justify-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> and
              lots of coffee
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} Venu Gopal Reddy Beereddy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
