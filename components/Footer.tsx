import Image from 'next/image'
import ContactForm from './ContactForm'
import { Ruler } from './Section'

const contacts = [
  { role: 'Engineering', name: 'Jules', emails: ['jules@kalgard.ai'] },
  { role: 'Product & Operations', name: 'Massimo', emails: ['massimo@kalgard.ai'] },
]

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-bedrock px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <Ruler />
        <div className="grid gap-6 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-12">
          <h2 className="flex items-center gap-3 self-start font-sans text-xs font-medium uppercase tracking-[0.2em] text-clay">
            <span className="h-1.5 w-1.5 shrink-0 bg-clay" aria-hidden="true" />
            Contact
          </h2>

          <div className="min-w-0">
            <a
              href="mailto:contact@kalgard.ai"
              className="block w-fit font-display text-3xl font-medium leading-none text-ink transition-colors hover:text-ink/70 md:text-[44px]"
            >
              contact@kalgard.ai
            </a>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {contacts.map(({ role, name, emails }) => (
                <div key={role}>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-clay">
                    {role} <span className="text-ink/60">· {name}</span>
                  </p>
                  {emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="mt-3 block w-fit break-all font-sans text-base text-ink/80 transition-colors hover:text-ink"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-12">
              <ContactForm />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-loam pt-8 md:flex-row md:items-center md:justify-between">
          <Image
            src="/logos/logo-h.png"
            alt="Kalgard"
            width={1296}
            height={304}
            className="h-6 w-auto self-start invert"
          />
          <div className="font-sans text-xs font-light text-ink/55">
            <p>Paris, France · INRIA-incubated · © 2026 Kalgard. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
