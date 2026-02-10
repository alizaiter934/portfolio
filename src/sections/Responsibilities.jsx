import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { responsibilities } from "../data/responsibilities.js";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 }
  }
};

const card = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export function Responsibilities() {
  return (
    <section
      id="responsibilities"
      className="section-padding border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Core responsibilities & impact"
          title="Areas where I focus day‑to‑day to support customers, teams, and the business."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={container}
          className="grid gap-5 md:grid-cols-2"
        >
          {responsibilities.map((item) => (
            <motion.article
              key={item.title}
              variants={card}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800 transition-colors transition-transform transition-shadow duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] text-slate-700">
                {item.description}
              </p>
              <p className="mt-3 text-[12px] text-slate-600">{item.impact}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

