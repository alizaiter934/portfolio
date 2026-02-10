import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { experience } from "../data/experience.js";

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * index, duration: 0.7, ease: "easeOut" }
  })
};

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Experience & leadership"
          title="Progressive responsibility across branch, operations, and supervisory roles."
          kicker="Roles combining day‑to‑day team leadership with accountability for service quality, risk, and adherence to MetLife and regulatory standards."
        />

        <ol className="relative mt-4 space-y-6 border-l border-brand-50 pl-5">
          {experience.map((role, index) => (
            <motion.li
              key={role.company}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={itemVariants}
              className="relative rounded-2xl border border-slate-200 bg-surface-subtle p-5 text-sm text-slate-800 transition-shadow duration-200 hover:shadow-soft"
            >
              <span className="absolute -left-[9px] top-5 h-4 w-4 rounded-full border border-brand-200 bg-white" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                    {role.company}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {role.role}
                  </p>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <p>{role.period}</p>
                  <p>{role.location}</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-[13px] text-slate-700">
                {role.highlights.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

