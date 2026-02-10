import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { testimonials } from "../data/testimonials.js";

const card = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      className="section-padding border-t border-slate-800/70 bg-slate-950/60 py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Highlights"
          title="What partners and leaders say."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <motion.figure
              key={item.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={card}
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm text-slate-200"
            >
              <blockquote className="text-[13px] text-slate-200">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs text-slate-400">
                <p className="font-medium text-slate-200">{item.name}</p>
                <p>{item.title}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

