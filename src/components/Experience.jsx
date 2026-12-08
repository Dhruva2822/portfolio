import { Briefcase, Calendar, Mic } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { experiences } from '../data/portfolioData'

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-reveal border-b border-slate-900 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships & Leadership"
          subtitle="Hands-on industry training and student community involvement."
        />

        <div className="space-y-6 border-l border-slate-800 pl-6">
          {experiences.map((item) => {
            const isLeadership = item.type === 'Campus Leadership'
            return (
              <article
                key={`${item.role}-${item.organization}`}
                className="relative rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-slate-700"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#020617] bg-blue-600"
                />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      {isLeadership ? (
                        <Mic className="h-4 w-4 text-cyan-400" />
                      ) : (
                        <Briefcase className="h-4 w-4 text-cyan-400" />
                      )}
                      <h3 className="font-heading text-lg font-semibold text-slate-50">
                        {item.role}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm font-medium text-blue-400">
                      {item.organization}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-slate-800 bg-[#020617] px-2.5 py-1 text-xs font-medium text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                  {item.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
