import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { skills } from "../data/skills.js";

const pillVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.03 * index, duration: 0.35, ease: "easeOut" }
  })
};

export function Skills() {
  const categories = [
    { key: "leadership", label: "Leadership & supervision" },
    { key: "operations", label: "Insurance operations & risk" },
    { key: "compliance", label: "Compliance & regulations" },
    { key: "tools", label: "Tools & systems" }
  ];

  return (
    <section
      id="skills"
      className="section-padding border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Skills & expertise"
          title="Practical skills for leading insurance operations teams."
          kicker="A mix of people leadership, insurance operations, regulatory awareness, and familiarity with the tools used in day‑to‑day work."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category, categoryIndex) => (
            <div
              key={category.key}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                {category.label}
              </p>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-120px" }}
                className="mt-3 flex flex-wrap gap-2"
              >
                {skills[category.key].map((item, index) => (
                  <motion.span
                    key={item}
                    custom={categoryIndex * 5 + index}
                    variants={pillVariants}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] text-slate-800"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

