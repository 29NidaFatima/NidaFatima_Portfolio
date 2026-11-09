import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, XIcon } from '../components/ui/BrandIcons'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f: Fields): Errors {
  const errors: Errors = {}
  if (!f.name.trim()) errors.name = 'Please enter your name.'
  if (!emailPattern.test(f.email.trim())) errors.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 10) errors.message = 'Please write at least a short message (10+ characters).'
  return errors
}

const inputClass =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-colors outline-none focus:border-accent/60 focus:ring-4 focus:ring-accent/10 aria-[invalid=true]:border-red-500/60'

/**
 * There is no backend, so the form composes the message and opens it in the
 * visitor's email app, addressed to Nida. Nothing is sent on the visitor's behalf.
 */
function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name.trim()}`)
    const body = encodeURIComponent(`${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-8" aria-describedby="contact-form-note">
      <div className="grid gap-4 sm:grid-cols-2">
        {(['name', 'email'] as const).map((key) => (
          <div key={key}>
            <label htmlFor={`contact-${key}`} className="mb-2 block text-sm font-medium">
              {key === 'name' ? 'Name' : 'Email'}
            </label>
            <input
              id={`contact-${key}`}
              type={key === 'email' ? 'email' : 'text'}
              autoComplete={key}
              value={fields[key]}
              onChange={update(key)}
              placeholder={key === 'name' ? 'Your name' : 'you@company.com'}
              aria-invalid={errors[key] ? true : undefined}
              aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
              className={inputClass}
            />
            {errors[key] && (
              <p id={`contact-${key}-error`} className="mt-1.5 text-xs text-red-500">
                {errors[key]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={fields.message}
          onChange={update('message')}
          placeholder="Tell me about the role or project…"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${inputClass} resize-y`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-xs text-subtle">
          This opens your email app with the message ready to send.
        </p>
        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
        >
          Send message
          <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <AnimatePresence>
        {opened && (
          <motion.p
            role="status"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-sm text-muted"
          >
            Your email app should have opened. If it didn't, write to{' '}
            <a href={`mailto:${profile.email}`} className="text-accent underline underline-offset-4">
              {profile.email}
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email copied' : 'Copy email address'}
      className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
    >
      {copied ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
    </button>
  )
}

export function Contact() {
  const channels = [
    { label: 'LinkedIn', value: 'in/nidafatima29', href: profile.socials.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', value: '29NidaFatima', href: profile.socials.github, Icon: GithubIcon },
    { label: 'X (Twitter)', value: '@NidaFatimaaaa', href: profile.socials.x, Icon: XIcon },
  ]

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title={
        <>
          Let's build something <span className="text-gradient">that works.</span>
        </>
      }
      description="Hiring for a full-stack, React or Node.js role, or have a project in mind? I'd be glad to hear from you."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-20 size-60 rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]" />
            <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
              <Mail size={20} aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm text-subtle">The quickest way to reach me</p>
            <div className="mt-2 flex items-center gap-3">
              <a href={`mailto:${profile.email}`} className="min-w-0 truncate text-lg font-semibold tracking-tight hover:text-accent sm:text-xl">
                {profile.email}
              </a>
              <CopyEmail />
            </div>
          </div>

          {channels.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-4 p-5 transition-colors hover:bg-surface-2/60"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-line bg-surface-2 text-fg">
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-subtle">{label}</p>
                <p className="truncate font-medium">{value}</p>
              </div>
              <ArrowUpRight size={18} className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden="true" />
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
