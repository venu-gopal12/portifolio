import { Download } from "lucide-react";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-900/90 text-white backdrop-blur-md">
      <nav
        className="container mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6"
        aria-label="Primary navigation"
      >
        <a
          href="#"
          className="shrink-0 text-lg font-bold transition-colors hover:text-emerald-400"
        >
          Venu Gopal
        </a>

        <div className="flex items-center gap-4 overflow-x-auto text-sm md:gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-slate-300 transition-colors hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download="Venu_Gopal_Reddy_Resume.pdf"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 font-medium text-white transition-colors hover:bg-emerald-600"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
