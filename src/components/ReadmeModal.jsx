import { useEffect, useRef, useState } from 'react'

// Fetches a repo's README as GitHub renders it, so the site always shows the current version.
async function loadReadme(repo) {
  const key = `readme:${repo}`
  try {
    const cached = sessionStorage.getItem(key)
    if (cached) return cached
  } catch {
    // storage blocked: just fetch
  }
  const res = await fetch(`https://api.github.com/repos/${repo}/readme`, {
    headers: { Accept: 'application/vnd.github.html+json' },
  })
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  const html = await res.text()
  try {
    sessionStorage.setItem(key, html)
  } catch {
    // ignore
  }
  return html
}

const isRelative = (url) => url && !/^([a-z]+:|\/\/|#|data:)/i.test(url)
const clean = (url) => url.replace(/^\.?\//, '')

// GitHub's HTML keeps repo-relative paths: point images at raw files and links at github.com.
function fixLinks(html, repo) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  doc.querySelectorAll('script, style, iframe').forEach((el) => el.remove())
  doc.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src')
    if (isRelative(src)) img.src = `https://raw.githubusercontent.com/${repo}/HEAD/${clean(src)}`
    img.loading = 'lazy'
  })
  doc.querySelectorAll('source[srcset]').forEach((s) => {
    const src = s.getAttribute('srcset')
    if (isRelative(src)) s.srcset = `https://raw.githubusercontent.com/${repo}/HEAD/${clean(src)}`
  })
  doc.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href')
    if (href.startsWith('#')) return
    if (isRelative(href)) a.href = `https://github.com/${repo}/blob/HEAD/${clean(href)}`
    a.target = '_blank'
    a.rel = 'noreferrer'
  })
  return doc.body.innerHTML
}

export default function ReadmeModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const bodyRef = useRef(null)
  const [tab, setTab] = useState(0)
  const [state, setState] = useState({ status: 'loading' })
  const readme = project.readmes[tab]

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    setState({ status: 'loading' })
    loadReadme(readme.repo)
      .then((html) => !cancelled && setState({ status: 'ready', html: fixLinks(html, readme.repo) }))
      .catch((err) => !cancelled && setState({ status: 'error', message: err.message }))
    return () => {
      cancelled = true
    }
  }, [readme.repo])

  useEffect(() => {
    if (state.status === 'ready' && bodyRef.current) bodyRef.current.scrollTop = 0
  }, [state])

  // In-page anchors: GitHub prefixes heading ids with "user-content-".
  function handleClick(e) {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    e.preventDefault()
    const id = decodeURIComponent(a.getAttribute('href').slice(1))
    const target =
      bodyRef.current.querySelector(`[id="user-content-${id}"]`) ||
      bodyRef.current.querySelector(`[id="${id}"]`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const repoUrl = `https://github.com/${readme.repo}`

  return (
    <dialog
      ref={dialogRef}
      className="readme-modal"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
      aria-labelledby="readme-title"
    >
      <div className="readme-modal__frame">
        <header className="readme-modal__head">
          <div>
            <span className="label">Intel // README</span>
            <h3 id="readme-title">{project.title}</h3>
          </div>
          <button className="readme-modal__close" onClick={() => dialogRef.current.close()} aria-label="Close README">
            ✕
          </button>
        </header>

        {project.readmes.length > 1 && (
          <div className="readme-modal__tabs" role="tablist">
            {project.readmes.map((r, i) => (
              <button key={r.repo} role="tab" aria-selected={i === tab} className={i === tab ? 'is-active' : ''} onClick={() => setTab(i)}>
                {r.label}
              </button>
            ))}
          </div>
        )}

        <div className="readme-modal__body" ref={bodyRef} onClick={handleClick}>
          {state.status === 'loading' && <p className="readme-modal__status">Loading README from GitHub…</p>}
          {state.status === 'error' && (
            <p className="readme-modal__status">
              Couldn't load the README ({state.message}).{' '}
              <a href={repoUrl} target="_blank" rel="noreferrer">Read it on GitHub ↗</a>
            </p>
          )}
          {state.status === 'ready' && <article className="readme" dangerouslySetInnerHTML={{ __html: state.html }} />}
        </div>

        <footer className="readme-modal__foot">
          <a href={repoUrl} target="_blank" rel="noreferrer" className="btn btn--small">
            <span>Open on GitHub ↗</span>
          </a>
        </footer>
      </div>
    </dialog>
  )
}
