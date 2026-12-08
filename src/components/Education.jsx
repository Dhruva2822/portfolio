import { GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { educationList } from '../data/portfolioData'

export default function Education() {
  return (
    <section
      id="education"
      className="section-reveal border-b border-slate-900 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
        />

        <div className="grid gap-4">
          {educationList.map((edu) => (
            <article
              key={`${edu.institution}-${edu.duration}`}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-slate-700 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-blue-400">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-slate-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                <span className="rounded-md border border-slate-800 bg-[#020617] px-2.5 py-1 text-xs font-medium text-slate-300">
                  {edu.duration}
                </span>
                <span className="text-sm font-semibold text-cyan-400">
                  {edu.metric}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
