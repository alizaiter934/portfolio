import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export function SectionHeader({ eyebrow, title, kicker }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      variants={variants}
      className="mb-8 max-w-2xl"
    >
      {eyebrow && (
        <div className="mb-2 flex items-center gap-2">
          <span className="h-px w-5 rounded-full bg-brand-500" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-700">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="text-xl font-semibold tracking-tight text-brand-700 sm:text-2xl">
        {title}
      </h2>
      {kicker && <p className="mt-3 text-sm text-slate-600">{kicker}</p>}
    </motion.div>
  );
}

