import { motion } from "framer-motion";
import { PrimaryButton } from "../components/PrimaryButton.jsx";
import profileImg from "../assets/profile.png";

const container = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08, duration: 0.5, ease: "easeOut" }
  }
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 }
};

export function Hero() {
  return (
    <section
      id="top"
      className="section-padding flex min-h-[86vh] items-center pt-10 sm:pt-14 lg:pt-20 bg-gradient-to-b from-surface-base to-brand-50/40"
    >
      <div className="max-width grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.1fr)] lg:items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="order-2 space-y-6 lg:order-1"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[11px] font-medium text-brand-700"
          >
            Insurance Supervisor / Manager – MetLife
          </motion.p>
          <motion.h1
            variants={item}
            className="text-3xl font-semibold tracking-tight text-brand-700 sm:text-4xl lg:text-[2.6rem]"
          >
            Leading teams to protect customers, manage risk, and uphold trust.
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            I&apos;m Ali Zaiter, an insurance supervisor and people manager with
            experience at MetLife overseeing policy and claims operations,
            guiding frontline teams, and ensuring that every decision balances
            customer care with risk, compliance, and business targets.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <PrimaryButton href="#experience">View experience</PrimaryButton>
            <PrimaryButton
              href="#contact"
              variant="secondary"
            >
              Get in touch
            </PrimaryButton>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-4 grid gap-4 text-xs text-slate-600 sm:grid-cols-3"
          >
            <div>
              <dt className="text-slate-500">Years in insurance operations</dt>
              <dd className="text-sm font-semibold text-accent-green">
                10+ years
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Teams supervised</dt>
              <dd className="text-sm font-semibold text-accent-green">
                Claims & policy servicing teams
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Focus</dt>
              <dd className="text-sm font-semibold text-accent-green">
                Service quality, risk, and compliance
              </dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="order-1 max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:mx-auto lg:order-2 lg:mx-0"
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-28 w-28 items-center justify-center rounded-[18px] border border-brand-100 bg-gradient-to-b from-brand-50 via-slate-50 to-slate-100 shadow-sm sm:h-32 sm:w-32 lg:h-36 lg:w-36">
              <img
                src={profileImg}
                alt="Professional headshot of insurance manager Ali Zaiter"
                className="h-full w-full rounded-[18px] object-cover object-top"
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900">
                Ali Zaiter
              </p>
              <p className="text-xs text-slate-600">
                Insurance Supervisor / Manager – MetLife
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-700">
            I supervise insurance teams with a focus on clear standards,
            consistent processes, and fair customer outcomes. My approach
            combines hands‑on coaching with disciplined review of risk and
            performance indicators.
          </p>
          <div className="mt-5 space-y-3 text-xs text-slate-600">
            <div className="flex items-start justify-between gap-4">
              <span className="text-slate-500">Current focus</span>
              <span className="text-right">
                Policy and claims oversight, quality assurance, and people
                development within MetLife operations
              </span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-slate-500">Works closely with</span>
              <span className="text-right">
                Frontline teams, risk and compliance, branch managers, and
                customer experience leaders
              </span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

