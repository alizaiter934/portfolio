import { motion } from "framer-motion";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="border-t border-brand-700 bg-brand-700"
    >
      <div className="section-padding">
        <div className="max-width flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-200 sm:flex-row">
          <p>© {year} Ali Zaiter. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:contact@alizaiter.com"
              className="transition-colors hover:text-accent-green"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent-green"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

