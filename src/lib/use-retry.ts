import { useEffect, useState } from "react"

const WAITS = [1500, 5000]

// For a photo that didn't load: try again twice after a short wait, since one hiccup from the
// server or a weak signal is usually over in seconds. Use `attempt` as the <img>'s key, so
// each try is a fresh request, and draw nothing while `waiting` or `failed`.
export function useRetry() {
  const [attempt, setAttempt] = useState(0)
  const [waiting, setWaiting] = useState(false)
  const failed = attempt >= WAITS.length && waiting

  useEffect(() => {
    if (!waiting || failed) return
    const timer = setTimeout(() => {
      setAttempt((n) => n + 1)
      setWaiting(false)
    }, WAITS[attempt])
    return () => clearTimeout(timer)
  }, [waiting, failed, attempt])

  return { attempt, waiting, failed, onError: () => setWaiting(true) }
}
