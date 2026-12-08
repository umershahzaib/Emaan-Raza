import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

/**
 * Generates a gentle, loopable birthday music bed so the site ships with a
 * working local audio asset. Replace public/assets/music/birthday-dream.wav
 * with any track you love and keep the same filename (or update the config).
 */

const sampleRate = 22050
const duration = 32
const frames = sampleRate * duration
const channels = 2
const left = new Float32Array(frames)
const right = new Float32Array(frames)

const note = (name) => {
  const names = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 }
  const match = name.match(/^([A-G]#?)(-?\d)$/)
  if (!match) throw new Error(`Bad note: ${name}`)
  const midi = 12 * (Number(match[2]) + 1) + names[match[1]]
  return 440 * 2 ** ((midi - 69) / 12)
}

const chords = [
  ['C3', 'E3', 'G3', 'B3', 'D4'],
  ['A2', 'C3', 'E3', 'G3', 'B3'],
  ['F2', 'A2', 'C3', 'E3', 'G3'],
  ['G2', 'B2', 'D3', 'F3', 'A3'],
  ['C3', 'E3', 'G3', 'B3', 'D4'],
  ['A2', 'C3', 'E3', 'G3', 'B3'],
  ['F2', 'A2', 'C3', 'E3', 'G3'],
  ['G2', 'B2', 'D3', 'F3', 'A3'],
]

const arpPattern = [0, 2, 4, 3, 1, 4, 2, 3]

const addTone = (start, length, frequency, gain, pan, type = 'sine') => {
  const startFrame = Math.floor(start * sampleRate)
  const endFrame = Math.min(frames, Math.floor((start + length) * sampleRate))
  const leftGain = gain * Math.sqrt((1 - pan) / 2)
  const rightGain = gain * Math.sqrt((1 + pan) / 2)
  const attack = 0.04
  const release = 0.55

  for (let i = startFrame; i < endFrame; i += 1) {
    const t = (i - startFrame) / sampleRate
    const progress = t / length
    const envelope =
      Math.min(1, t / attack) *
      Math.min(1, Math.max(0, (length - t) / release)) *
      Math.exp(-1.7 * progress)
    const fundamental = Math.sin(2 * Math.PI * frequency * t)
    const overtone = Math.sin(2 * Math.PI * frequency * 2 * t) * 0.14
    const shimmer = Math.sin(2 * Math.PI * frequency * 3.01 * t) * 0.04
    const sample = (fundamental + overtone + shimmer) * envelope * gain
    left[i] += sample * leftGain
    right[i] += sample * rightGain
  }
}

const addPad = (start, length, frequency, gain, pan) => {
  const startFrame = Math.floor(start * sampleRate)
  const endFrame = Math.min(frames, Math.floor((start + length) * sampleRate))
  const leftGain = gain * Math.sqrt((1 - pan) / 2)
  const rightGain = gain * Math.sqrt((1 + pan) / 2)

  for (let i = startFrame; i < endFrame; i += 1) {
    const t = (i - startFrame) / sampleRate
    const fadeIn = Math.min(1, t / 1.1)
    const fadeOut = Math.min(1, (length - t) / 1.1)
    const envelope = Math.max(0, Math.min(fadeIn, fadeOut))
    const vibrato = Math.sin(2 * Math.PI * 0.17 * t) * 0.0018
    const wave =
      Math.sin(2 * Math.PI * (frequency + vibrato) * t) +
      Math.sin(2 * Math.PI * (frequency * 1.003 + vibrato) * t) * 0.55 +
      Math.sin(2 * Math.PI * (frequency * 0.997) * t) * 0.4
    const sample = wave * envelope * gain
    left[i] += sample * leftGain
    right[i] += sample * rightGain
  }
}

// Warm pad and a gentle music-box arpeggio.
chords.forEach((chord, chordIndex) => {
  const chordStart = chordIndex * 4
  chord.forEach((name, voiceIndex) => {
    const frequency = note(name)
    addPad(chordStart, 4.4, frequency, 0.032, voiceIndex % 2 === 0 ? -0.35 : 0.35)
  })

  for (let step = 0; step < 8; step += 1) {
    const stepStart = chordStart + step * 0.5
    const noteName = chord[arpPattern[step] % chord.length]
    const frequency = note(noteName) * 2
    const pan = Math.sin((step + chordIndex) * 1.3) * 0.55
    addTone(stepStart, 1.7, frequency, 0.065, pan)
  }

  // A high sparkle every other bar.
  if (chordIndex % 2 === 0) {
    const sparkle = note(chord[chord.length - 1]) * 4
    addTone(chordStart + 2.5, 2.4, sparkle, 0.022, 0.55)
  }
})

// Simple ping-pong delay for air and depth.
const delayedLeft = new Float32Array(frames)
const delayedRight = new Float32Array(frames)
const delayFrames = Math.floor(sampleRate * 0.34)
for (let i = 0; i < frames; i += 1) {
  const l = i >= delayFrames ? left[i - delayFrames] : 0
  const r = i >= delayFrames ? right[i - delayFrames] : 0
  delayedLeft[i] = l * 0.18 + (i >= delayFrames ? delayedRight[i - delayFrames] * 0.08 : 0)
  delayedRight[i] = r * 0.18 + (i >= delayFrames ? delayedLeft[i - delayFrames] * 0.08 : 0)
}

let peak = 0
for (let i = 0; i < frames; i += 1) {
  left[i] += delayedLeft[i]
  right[i] += delayedRight[i]
  peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]))
}

const normalise = peak > 0 ? 0.78 / peak : 1
const fade = 0.7
const wav = Buffer.alloc(44 + frames * channels * 2)
wav.write('RIFF', 0)
wav.writeUInt32LE(36 + frames * channels * 2, 4)
wav.write('WAVE', 8)
wav.write('fmt ', 12)
wav.writeUInt32LE(16, 16)
wav.writeUInt16LE(1, 20)
wav.writeUInt16LE(channels, 22)
wav.writeUInt32LE(sampleRate, 24)
wav.writeUInt32LE(sampleRate * channels * 2, 28)
wav.writeUInt16LE(channels * 2, 32)
wav.writeUInt16LE(16, 34)
wav.write('data', 36)
wav.writeUInt32LE(frames * channels * 2, 40)

let offset = 44
for (let i = 0; i < frames; i += 1) {
  const t = i / sampleRate
  const fadeIn = Math.min(1, t / fade)
  const fadeOut = Math.min(1, (duration - t) / fade)
  const envelope = Math.max(0, Math.min(fadeIn, fadeOut))
  const l = Math.max(-1, Math.min(1, left[i] * normalise * envelope))
  const r = Math.max(-1, Math.min(1, right[i] * normalise * envelope))
  wav.writeInt16LE(Math.round(l * 32767), offset)
  wav.writeInt16LE(Math.round(r * 32767), offset + 2)
  offset += 4
}

const output = resolve('public/assets/music/birthday-dream.wav')
mkdirSync(dirname(output), { recursive: true })
writeFileSync(output, wav)
console.log(`Wrote ${output} (${(wav.length / 1024 / 1024).toFixed(2)} MB)`)
