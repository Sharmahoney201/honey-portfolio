import { useState } from 'react'
import { profile } from '../data'
import { Reveal, SecHead } from './Motion'
import { Arrow } from './Icons'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Enquiry from ${f.get('name')}`)
    const body = encodeURIComponent(`${f.get('project')}\n\n— ${f.get('name')} (${f.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const links = [
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}` },
    { k: 'Phone', v: profile.phone, href: profile.phoneHref },
    { k: 'LinkedIn', v: 'in/honey-sharma', href: profile.linkedin },
    { k: 'GitHub', v: 'Sharmahoney201', href: profile.github },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SecHead num="06" label="Contact" title="Let’s build something." />
        <div className="contact-grid">
          <Reveal>
            <p className="contact-sub">
              Hiring, collaborating or just want to talk shop? Send a note — I usually reply within a day.
            </p>
            <ul className="contact-links">
              {links.map((l) => (
                <li key={l.k}>
                  <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    <span className="meta">{l.k}</span>
                    <span className="contact-val">{l.v}</span>
                    <Arrow className="row-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="form" onSubmit={submit}>
              <div className="field">
                <label className="meta" htmlFor="name">Name</label>
                <input id="name" name="name" required autoComplete="name" placeholder="Your name" />
              </div>
              <div className="field">
                <label className="meta" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
              </div>
              <div className="field">
                <label className="meta" htmlFor="project">Message</label>
                <textarea id="project" name="project" rows="4" required placeholder="A role, a project, an idea…" />
              </div>
              <button className="btn btn-dark btn-block" type="submit">
                Send message <Arrow />
              </button>
              {sent && (
                <p className="form-note" role="status">
                  Your email app should open now. If not, write to {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}