import { SectionHeader } from "../components/SectionHeader.jsx";
import { responsibilities } from "../data/responsibilities.js";
import { useScrollReveal } from "../components/useScrollReveal.js";
import profileImg from "../assets/profile.png";

export function Responsibilities() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="responsibilities"
      className="section-padding border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="max-width grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
        <div className="relative hidden lg:block">
          <div className="sticky top-28 h-80 overflow-hidden rounded-3xl bg-gradient-to-b from-brand-50 via-surface-subtle to-white shadow-soft">
            <div className="flex h-full items-end justify-center p-6">
              <div className="w-full max-w-xs rounded-3xl border border-white/70 bg-white/80 p-3 shadow-soft backdrop-blur">
                <img
                  src={profileImg}
                  alt="Professional portrait of Ali Zaiter, insurance supervisor"
                  className="h-40 w-full rounded-2xl object-cover object-top"
                />
                <div className="mt-3 text-xs text-slate-700">
                  <p className="font-semibold text-slate-900">Ali Zaiter</p>
                  <p className="text-[11px]">
                    Insurance Supervisor / Manager – MetLife
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={revealRef} className="reveal-container space-y-6">
          <SectionHeader
            eyebrow="Core responsibilities & impact"
            title="Areas where I focus day‑to‑day to support customers, teams, and the business."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {responsibilities.map((item, index) => (
              <article
                key={item.title}
                className="reveal-element group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-800 transition-colors transition-transform transition-shadow duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"
                style={{ transitionDelay: `${0.05 * index}s` }}
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] text-slate-700">
                  {item.description}
                </p>
                <p className="mt-3 text-[12px] text-slate-600">{item.impact}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

