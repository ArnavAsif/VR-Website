import { useEffect, useRef, useState } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

interface ScrambleInProps {
  text: string
  delay: number
  triggered: boolean
  className?: string
}

export default function ScrambleIn({ text, delay, triggered, className }: ScrambleInProps) {
  const [display, setDisplay] = useState('')
  const [started, setStarted] = useState(false)
  const cursorRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!triggered || started) return
    timeoutRef.current = setTimeout(() => {
      setStarted(true)
      cursorRef.current = 0

      intervalRef.current = setInterval(() => {
        cursorRef.current += 0.5
        const cursor = cursorRef.current

        let out = ''
        for (let i = 0; i < text.length; i++) {
          const char = text[i]
          if (char === ' ') {
            out += ' '
            continue
          }
          if (i < cursor) {
            out += char
          } else if (i < cursor + 3) {
            out += randomChar()
          } else {
            out += ''
          }
        }
        setDisplay(out)

        if (cursor >= text.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplay(text)
        }
      }, 25)
    }, delay)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggered])

  if (!started) {
    return <span className={className} dangerouslySetInnerHTML={{ __html: '&nbsp;' }} />
  }

  return <span className={className}>{display}</span>
}
