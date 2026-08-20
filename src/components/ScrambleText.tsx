import { useEffect, useRef, useState } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><'

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)]
}

interface ScrambleTextProps {
  text: string
  isHovered: boolean
  className?: string
}

const FRAMES_PER_CHAR = 4

export default function ScrambleText({ text, isHovered, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const frameRef = useRef(0)

  useEffect(() => {
    if (isHovered) {
      frameRef.current = 0
      intervalRef.current = setInterval(() => {
        frameRef.current += 1
        const revealCount = Math.floor(frameRef.current / FRAMES_PER_CHAR)

        let out = ''
        for (let i = 0; i < text.length; i++) {
          const char = text[i]
          if (char === ' ') {
            out += ' '
          } else if (i < revealCount) {
            out += char
          } else {
            out += randomChar()
          }
        }
        setDisplay(out)

        if (revealCount >= text.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplay(text)
        }
      }, 25)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setDisplay(text)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, text])

  return <span className={className}>{display}</span>
}
