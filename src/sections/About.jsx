import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

export function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="max-width">
        <SectionHeader
          eyebrow="Professional summary"
          title="Experienced insurance supervisor focused on customer trust and operational discipline."
          kicker="I oversee policy and claims operations, lead frontline teams, and partner with managers to maintain high standards of service, compliance, and risk control."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.45 }}
          variants={cardVariants}
          className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
            <p className="mb-3">
              Over the past decade I&apos;ve worked in life and protection
              insurance operations with a focus on supervising teams, guiding
              daily decisions, and ensuring policies and claims are handled
              accurately and fairly.
            </p>
            <p className="mb-3">
              My role is to create structure and clarity: aligning procedures
              with MetLife standards, monitoring service levels, and providing
              regular coaching so that each team member understands what “good”
              looks like in customer conversations and back‑office work.
            </p>
            <p>
              Colleagues describe me as calm, dependable, and precise. I focus
              on strong communication, timely escalation of issues, and
              follow‑through on agreed actions.
            </p>
          </div>

          <div className="grid gap-4 text-xs text-slate-700">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Leadership focus
              </p>
              <ul className="space-y-1.5">
                <li>• Setting clear expectations and targets for teams.</li>
                <li>• Reviewing cases and coaching for quality and judgement.</li>
                <li>• Working with risk and compliance on sensitive matters.</li>
                <li>• Maintaining consistent, transparent communication with management.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                What I&apos;m looking for
              </p>
              <p>
                Supervisory and managerial opportunities where I can lead
                insurance operations teams, improve processes, and support
                customers and colleagues in a structured, compliant way.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

