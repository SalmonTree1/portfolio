import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Copy } from 'lucide-react'
import { DOSSIER } from './data/dossier'
import { Dock } from './components/Dock'
import { TypewriterHandle } from './components/TypewriterHandle'

export default function App() {
  const [theme, setTheme] = useState<'olive' | 'noir'>('olive')
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  function scheduleReset() {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }
    resetTimerRef.current = window.setTimeout(() => setCopyState('idle'), 1800)
  }

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(DOSSIER.email)
      } else {
        const area = document.createElement('textarea')
        area.value = DOSSIER.email
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(area)
        if (!ok) throw new Error('execCommand copy failed')
      }
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    scheduleReset()
  }

  const lifeParagraphs = DOSSIER.lifeOutside.split('\n\n')

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip pb-28">
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none fixed inset-0 z-30 opacity-60"
      />

      <main className="mx-auto max-w-[960px] px-5 pt-10 sm:px-8">
        <section className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <div>
            <h1 className="font-pixel text-4xl tracking-tight sm:text-5xl">
              <TypewriterHandle
                text={DOSSIER.handle}
                speedMs={65}
                startDelayMs={120}
                cursor
              />
            </h1>

            <div className="mt-7">
              <h2 className="border-b border-line pb-1.5 text-lg font-medium">
                Intro
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
                {DOSSIER.intro.map((p, i) => (
                  <p key={`intro-${i}`}>{p}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="mt-3 inline-flex items-center gap-1.5 rounded border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted transition hover:text-ink"
              >
                {copyState === 'copied' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copyState === 'copied'
                  ? 'Copied!'
                  : copyState === 'failed'
                    ? 'Copy failed — select manually'
                    : DOSSIER.email}
              </button>
            </div>

            <div className="mt-7">
              <h2 className="border-b border-line pb-1.5 text-lg font-medium">
                Bio
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
                {DOSSIER.bio.map((p, i) => (
                  <p key={`bio-${i}`}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <aside className="md:mt-14">
            <div className="overflow-hidden rounded-xl border border-line bg-surface">
              <img
                src={DOSSIER.heroImage}
                alt={DOSSIER.heroAlt}
                loading="eager"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <blockquote className="mt-3 text-right font-mono text-xs leading-relaxed text-muted">
              <p>{DOSSIER.quote}</p>
              <footer className="mt-1">{DOSSIER.quoteAuthor}</footer>
            </blockquote>
          </aside>
        </section>

        <section id="projects" className="mt-12">
          <h2 className="border-b border-line pb-1.5 text-lg font-medium">
            Top projects
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {DOSSIER.projects.map((project) => (
              <article
                key={project.id}
                className="group flex transform-gpu flex-col justify-between rounded-2xl border border-line bg-surface p-4 shadow-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block overflow-hidden rounded-xl border border-line bg-black/40"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full transform-gpu object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </a>
                  <h3 className="mt-4 text-base font-medium">{project.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-tag px-3 py-1 font-mono text-xs text-red-100/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-line bg-accent/35 px-3.5 py-1 text-xs font-medium transition hover:bg-accent/55"
                  >
                    More on Github
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="life" className="mt-12">
          <h2 className="border-b border-line pb-1.5 text-lg font-medium">
            Life outside code
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <div className="flex items-start justify-center gap-3 pt-2 sm:justify-start">
                {[DOSSIER.photos.fuji, DOSSIER.photos.nyc].map((shot) => (
                  <div key={shot.label} className={shot.tilt}>
                    <figure className="group w-36 transform-gpu rounded-sm bg-[#e7e6df] p-2 pb-5 text-[#1b1c19] shadow-md transition duration-200 ease-out hover:z-10 hover:-translate-y-1 hover:scale-[1.08] hover:shadow-xl">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover"
                      />
                      <figcaption className="mt-1.5 text-center font-mono text-[11px]">
                        {shot.label}
                      </figcaption>
                    </figure>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-ink/90">
                {lifeParagraphs.map((para, i) => (
                  <p key={`life-${i}`}>{para}</p>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-center text-base font-medium md:text-left">Travel</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">
                  {DOSSIER.travel}
                </p>
              </div>

              <div>
                <h3 className="text-center text-base font-medium md:text-left">Notes</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">
                  {DOSSIER.notes}
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-14 flex items-center justify-between border-t border-line pt-4 font-mono text-xs text-muted">
          <span>{DOSSIER.handle}</span>
          <a href="#top" className="hover:text-ink">
            ↑ top
          </a>
        </footer>
      </main>

      <Dock onToggleTheme={() => setTheme((t) => (t === 'olive' ? 'noir' : 'olive'))} />
    </div>
  )
}
