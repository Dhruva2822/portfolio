import { Code2, Layers, Users, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skillCategories } from '../data/portfolioData'

const iconMap = {
  Code2,
  Layers,
  Wrench,
  Users,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-reveal border-b border-slate-900 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Technical & Professional Toolkit"
          subtitle="Tools, libraries, and practices I use across coursework, internships, and data science projects."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code2
            return (
              <div
                key={category.title}
                className="rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-slate-700"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-slate-100">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-slate-800 bg-[#020617] px-3 py-1.5 text-sm text-slate-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
