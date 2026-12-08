import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function Hero() {
  return (
    <section
      id="home"
      className="border-b border-slate-900 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#0F172A] px-3 py-1 text-xs font-medium text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            <span>{profile.location}</span>
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-4 font-heading text-lg font-medium text-cyan-400 sm:text-xl">
            {profile.title}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#020617]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.resumePath}
              download="Meda_Dhruva_Teja_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-500/60 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-[#020617]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 border-t border-slate-900 pt-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
