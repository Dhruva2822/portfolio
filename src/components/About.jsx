import SectionHeading from './SectionHeading'
import { aboutContent } from '../data/portfolioData'

export default function About() {
  return (
    <section
      id="about"
      className="section-reveal border-b border-slate-900 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="A bit about me"
        />

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-200">
              Quick Snapshot
            </h3>
            <dl className="mt-4 space-y-4">
              {aboutContent.highlights.map((item) => (
                <div key={item.label} className="border-b border-slate-800/80 pb-3 last:border-b-0 last:pb-0">
                  <dt className="text-xs font-medium text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-100">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
