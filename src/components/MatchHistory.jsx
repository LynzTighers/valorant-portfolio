import { useState } from 'react'
import { matches } from '../data/profile.js'
import SectionHeader from './SectionHeader.jsx'
import ReadmeModal from './ReadmeModal.jsx'

export default function MatchHistory() {
  const [open, setOpen] = useState(0)
  const [reading, setReading] = useState(null)

  return (
    <section id="matches" className="section">
      <SectionHeader index="03" title="Match History" note="Projects, newest first" />

      <ol className="matches">
        {matches.map((m, i) => {
          const isOpen = open === i
          return (
            <li key={m.title} className={`match match--${m.status}${isOpen ? ' is-open' : ''}`}>
              <button
                className="match__row"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="match__result">
                  {m.result}
                  <small>{m.year}</small>
                </span>
                <span className="match__title">
                  {m.title}
                  <small>{m.map}</small>
                </span>
                <span className="match__stats">
                  {m.stats.map((s) => (
                    <span key={s.label}>
                      <b>{s.value}</b>
                      {s.label}
                    </span>
                  ))}
                </span>
                <span className="match__chevron" aria-hidden="true" />
              </button>

              {isOpen && (
                <div className="match__details">
                  <div className="match__media">
                    <figure className="match__cover">
                      <img src={m.cover.src} alt={m.cover.alt} />
                      {m.coverNote && <figcaption>{m.coverNote}</figcaption>}
                    </figure>
                    {m.gallery.length > 0 && (
                      <div className="match__gallery">
                        {m.gallery.map((g) => (
                          <a key={g.src} href={g.src} target="_blank" rel="noreferrer" title={g.alt}>
                            <img src={g.src} alt={g.alt} loading="lazy" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="match__info">
                    <p className="match__summary">{m.summary}</p>
                    <ul>
                      {m.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {m.stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="match__links">
                      <button className="btn btn--small btn--primary" onClick={() => setReading(m)}>
                        <span>{m.readmes.length > 1 ? 'Read the READMEs' : 'Read the README'}</span>
                      </button>
                      {m.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn--small btn--ghost">
                          <span>{l.label} ↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {reading && <ReadmeModal project={reading} onClose={() => setReading(null)} />}
    </section>
  )
}
