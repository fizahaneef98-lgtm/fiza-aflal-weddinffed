// Background music controller. Music only ever starts after a visitor gesture.
import { media } from '../config/wedding'

let audio = null
let wantPlaying = false
const listeners = new Set()
const emit = () => listeners.forEach((fn) => fn(isPlaying()))

function getAudio() {
  if (!audio && typeof Audio !== 'undefined') {
    audio = new Audio(media.music)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0
    audio.addEventListener('play', emit)
    audio.addEventListener('pause', emit)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) audio.pause()
      else if (wantPlaying) audio.play().catch(() => {})
    })
  }
  return audio
}

function fadeTo(target, ms = 1600) {
  const a = getAudio()
  if (!a) return
  const start = a.volume
  const t0 = performance.now()
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms)
    a.volume = Math.max(0, Math.min(1, start + (target - start) * k))
    if (k < 1) requestAnimationFrame(step)
    else if (target === 0) a.pause()
  }
  requestAnimationFrame(step)
}

export function isPlaying() {
  return !!audio && !audio.paused
}

export function playMusic() {
  const a = getAudio()
  if (!a) return Promise.resolve(false)
  wantPlaying = true
  return a.play().then(() => { fadeTo(0.55); return true }).catch(() => false)
}

export function pauseMusic() {
  wantPlaying = false
  fadeTo(0, 500)
}

export function toggleMusic() {
  if (isPlaying() && wantPlaying) pauseMusic()
  else playMusic()
}

export function onMusicChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// Warm the file in the cache without playing it
export function primeMusic() { getAudio() }

// Call inside a tap handler: lets iOS start the music later (e.g. after the mic is released)
export function unlockMusic() {
  const a = getAudio()
  if (!a || !a.paused) return
  a.muted = true
  a.play().then(() => { a.pause(); a.muted = false; a.currentTime = 0 }).catch(() => { a.muted = false })
}
