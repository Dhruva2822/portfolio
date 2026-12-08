import { Award, ExternalLink, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { achievements, certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-reveal border-b border-slate-900 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & Achievements"
          subtitle="Verified cloud and data analytics credentials alongside campus leadership recognition."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-5 transition-colors hover:border-slate-700"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-cyan-400">
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-heading text-base font-semibold text-slate-100">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
              </div>

              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  <span>View Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>

        {achievements.length > 0 && (
          <div className="mt-6 grid gap-4">
            {achievements.map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-slate-800 bg-[#0F172A] p-5"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-blue-400">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-slate-100">
                    {item.title}
                    <span className="ml-2 text-sm font-normal text-cyan-400">
                      · {item.organization}
                    </span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
