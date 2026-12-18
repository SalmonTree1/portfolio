import { useEffect, useState } from 'react'

interface TypewriterHandleProps {
  text?: string
  speedMs?: number
  startDelayMs?: number
  className?: string
  cursor?: boolean
}

export function TypewriterHandle({
  text = '@SalmonTree',
  speedMs = 65,
  startDelayMs = 120,
  className = '',
  cursor = true,
}: TypewriterHandleProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setCount(text.length)
      return
    }

    setCount(0)
    let intervalId: number | undefined

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            window.clearInterval(intervalId)
            return prev
          }
          return prev + 1
        })
      }, speedMs)
    }, startDelayMs)

    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [text, speedMs, startDelayMs])

  const done = count >= text.length

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      {cursor && (
        <span
          aria-hidden="true"
          className={`ml-0.5 inline-block h-[0.95em] w-[0.55ch] translate-y-[0.08em] bg-current ${
            done ? 'caret-blink' : 'opacity-100'
          }`}
        />
      )}
    </span>
  )
}
