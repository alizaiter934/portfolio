import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { certifications } from "../data/certifications.js";

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-padding border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Certifications & development"
          title="Ongoing learning in insurance, compliance, and leadership."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((itemData) => (
            <motion.div
              key={itemData.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={item}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 transition-transform transition-shadow duration-200 hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="text-sm font-semibold text-slate-900">
                {itemData.name}
              </p>
              <p className="mt-1 text-xs text-slate-600">{itemData.provider}</p>
              <p className="mt-2 text-[13px] text-slate-700">
                {itemData.focus}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

