import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/portfolioData'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="section-reveal py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Open to data science internships, entry-level opportunities, and collaborative academic or open-source projects."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-cyan-400">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-base font-semibold text-slate-100">
                Email
              </h3>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block break-all text-sm text-slate-300 transition-colors hover:text-cyan-400"
              >
                {profile.email}
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-md border border-slate-700 bg-[#020617] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-slate-700"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-blue-400">
                <Linkedin className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-base font-semibold text-slate-100">
                LinkedIn
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Connect with me professionally
              </p>
            </div>
            <span className="mt-5 text-xs font-semibold text-cyan-400">
              View Profile →
            </span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-slate-700 sm:col-span-2 lg:col-span-1"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#020617] text-slate-200">
                <Github className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-base font-semibold text-slate-100">
                GitHub
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                github.com/Dhruva2822
              </p>
            </div>
            <span className="mt-5 text-xs font-semibold text-cyan-400">
              View Repositories →
            </span>
          </a>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400">
          <MapPin className="h-3.5 w-3.5 text-slate-500" />
          <span>Based in {profile.location}</span>
        </p>
      </div>
    </section>
  )
}
