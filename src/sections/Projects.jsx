import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { projects } from "../data/projects.js";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
};

const card = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export function Projects() {
  return (
    <section
      id="projects"
      className="section-padding border-t border-slate-800/70 bg-slate-950/60 py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Case Studies"
          title="Selected work where I shaped direction and delivery."
          kicker="A sample of initiatives that reflect how I operate across discovery, planning, and execution."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={container}
          className="grid gap-5 md:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={card}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm text-slate-200 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:border-brand-500/60 hover:bg-slate-900 hover:shadow-soft"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                {project.role}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-50">
                {project.title}
              </h3>
              <p className="mt-3 text-[13px] text-slate-300">
                {project.description}
              </p>
              <p className="mt-3 text-[13px] text-slate-400">{project.impact}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

