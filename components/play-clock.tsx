'use client'

import { useSyncExternalStore } from 'react'

const CAREER_START = Date.UTC(2011, 0, 3, 15)

function format(ms: number) {
  const totalMinutes = Math.floor(ms / 60000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  const seconds = Math.floor(ms / 1000) % 60
  return `${hours.toLocaleString('en-US')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000)
  return () => clearInterval(id)
}

const nowInSeconds = () => Math.floor(Date.now() / 1000) * 1000

// Career "play time" since the first day at Bazaarvoice. The server snapshot is null,
// so the prerendered shell stays deterministic and the clock starts after hydration.
export function PlayClock() {
  const now = useSyncExternalStore(subscribe, nowInSeconds, () => null)

  return <span className="mako-num play-clock">{now === null ? '--:--:--' : format(now - CAREER_START)}</span>
}
