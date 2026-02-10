import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";

const variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Contact"
          title="Open to conversations about supervisory and managerial roles in insurance operations."
          kicker="If you represent MetLife or another insurance organisation and would like to discuss experience, fit, or opportunities, please use the details below."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={variants}
          className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
        >
          <div className="space-y-4 text-sm text-slate-700">
            <p>
              The best way to reach me is via email or LinkedIn. I&apos;m happy
              to provide more detailed information about my work at MetLife,
              discuss team leadership experience, or explore how I can support
              your operations.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:contact@alizaiter.com"
                className="block text-sm font-medium text-brand-700 hover:text-brand-600"
              >
                contact@alizaiter.com
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="block text-sm font-medium text-slate-800 hover:text-slate-900"
              >
                LinkedIn profile
              </a>
            </div>
          </div>

          <form
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-brand-500/70 placeholder:text-slate-400 focus:border-brand-500 focus:ring-1"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-brand-500/70 placeholder:text-slate-400 focus:border-brand-500 focus:ring-1"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Short note
              </label>
              <textarea
                id="message"
                rows={3}
                className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-brand-500/70 placeholder:text-slate-400 focus:border-brand-500 focus:ring-1"
                placeholder="A few lines on what you’re working on or looking for."
              />
            </div>
            <button
              type="submit"
              className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-4 py-2.5 text-xs font-medium text-white shadow-soft transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
            >
              Send (opens your email client)
            </button>
            <p className="pt-1 text-[11px] text-slate-500">
              This form does not submit data anywhere. It&apos;s here as a
              guided way to structure your introductory email.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

