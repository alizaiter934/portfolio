import { motion } from "framer-motion";

export function PrimaryButton({ children, href, variant = "primary" }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50";

  const styles =
    variant === "primary"
      ? "bg-brand-600 text-white hover:bg-brand-700 shadow-soft"
      : "border border-slate-300 text-slate-900 hover:border-brand-500/70 hover:bg-slate-50";

  return (
    <motion.a
      whileHover={{ y: -1 }}
      href={href}
      className={`${base} ${styles}`}
    >
      {children}
    </motion.a>
  );
}

