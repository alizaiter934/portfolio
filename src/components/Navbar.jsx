import { motion } from "framer-motion";
import monogram from "../assets/monogram.svg";

const links = [
  { href: "#about", label: "Summary" },
  { href: "#experience", label: "Experience" },
  { href: "#responsibilities", label: "Core Responsibilities" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="section-padding">
        <div className="max-width flex items-center justify-between py-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            <img
              src={monogram}
              alt="Personal mark"
              className="h-9 w-9 rounded-xl border border-brand-50 bg-brand-50"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-slate-900">
                Ali Zaiter
              </span>
              <span className="text-xs text-slate-500">
                Insurance Supervisor / Manager – MetLife
              </span>
            </div>
          </motion.div>

          <nav className="hidden items-center gap-8 text-sm text-ink-muted md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative transition-colors hover:text-brand-700"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-brand-500 transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-900 shadow-sm transition hover:border-brand-500/80 hover:text-brand-700"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}

