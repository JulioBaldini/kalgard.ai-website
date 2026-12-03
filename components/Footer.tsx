import Image from 'next/image'
import ContactForm from './ContactForm'

const contacts = [
  { role: 'Engineering', name: 'Jules', emails: ['jules@kalgard.ai'] },
  { role: 'Product & Operations', name: 'Massimo', emails: ['massimo@kalgard.ai'] },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-loam bg-bedrock px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-clay">
          Contact
        </h2>
        <div className="mt-3 h-px w-10 bg-clay/40" />

        <div className="mt-10 grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <div className="lg:col-span-2">
            <a
              href="mailto:contact@kalgard.ai"
              className="block w-fit font-display text-2xl font-medium uppercase leading-none text-ink transition-colors hover:text-marker md:text-h3"
            >
              contact@kalgard.ai
            </a>

            <div className="mt-12 grid gap-8">
              {contacts.map(({ role, name, emails }) => (
                <div key={role}>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-clay">
                    {role} <span className="text-ink/60">· {name}</span>
                  </p>
                  {emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="mt-3 block w-fit break-all font-sans text-base text-ink/80 transition-colors hover:text-marker"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              ))}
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
          <div className="font-sans text-xs font-light text-ink/40">
            <p>Paris, France · INRIA-incubated · © 2026 Kalgard. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
