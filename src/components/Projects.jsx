import { ExternalLink, FolderGit2, Github } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolioData'

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-reveal border-b border-slate-900 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Academic & Applied Projects"
          subtitle="Applied machine learning and analytics projects focused on practical problem-solving."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-slate-700"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-cyan-400">
                    <FolderGit2 className="h-5 w-5" />
                  </span>

                  {(project.githubUrl || project.demoUrl) && (
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-400"
                        >
                          <Github className="h-4 w-4" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-400"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <h3 className="font-heading text-xl font-semibold text-slate-50">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 rounded-lg border border-slate-800/80 bg-[#020617] p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    Purpose & Impact
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {project.purpose}
                  </p>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
