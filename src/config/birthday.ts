export type GalleryItem = {
  src: string
  alt: string
  caption: string
  /** Optional short note shown under the caption. */
  note?: string
  /** Rotation in degrees for the polaroid. */
  tilt: number
  /** True when this is one of the built-in illustration placeholders. */
  placeholder?: boolean
}

export type BirthdayConfig = {
  name: string
  birthday: {
    year: number
    month: number
    day: number
  }
  relationship: string
  intro: {
    greeting: string
    subtitle: string
    button: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
  }
  letter: {
    greeting: string
    message: string
    signOff: string
    signature: string
  }
  gallery: GalleryItem[]
  music: {
    src: string
    title: string
    artist: string
    defaultVolume: number
  }
  theme: {
    background: string
    secondaryBackground: string
    primaryPink: string
    softPink: string
    lightPink: string
    white: string
  }
}

/**
 * Everything personal lives here.
 * Swap the gallery images, letter, or music without touching the components.
 */
export const birthdayConfig: BirthdayConfig = {
  name: 'Emaan',
  birthday: {
    year: 2026,
    month: 12,
    day: 14,
  },
  relationship: 'Friend',
  intro: {
    greeting: 'Hey Emaan! 🎀',
    subtitle: 'I made a little something special for you...',
    button: 'Open Your Surprise 💗',
  },
  hero: {
    eyebrow: 'A little celebration, just for you',
    title: 'A Little World of Emaan',
    subtitle:
      'Because someone as special as you deserves a little extra happiness.',
  },
  letter: {
    greeting: 'Dear Emaan,',
    message: `Happy Birthday! 💗

May your life always be filled with happiness, beautiful moments, endless smiles and countless reasons to celebrate.

I hope this new chapter brings you success, peace and everything your heart wishes for.

Keep smiling, keep shining and never stop being your wonderful self.

Have the most amazing birthday!`,
    signOff: 'With lots of best wishes,',
    signature: 'Your Friend 🎀',
  },
  gallery: [
    {
      src: '/assets/images/placeholder-stars.svg',
      alt: 'A dreamy pink night sky illustration',
      caption: 'A sky full of wishes',
      note: 'A little photo can live here',
      tilt: -4,
      placeholder: true,
    },
    {
      src: '/assets/images/placeholder-moon.svg',
      alt: 'A soft crescent moon and flowers illustration',
      caption: 'Somewhere dreamy',
      note: 'Add one of your favorite moments',
      tilt: 3,
      placeholder: true,
    },
    {
      src: '/assets/images/placeholder-heart.svg',
      alt: 'A glowing pink heart illustration',
      caption: 'Softly, beautifully',
      note: 'Your story goes here',
      tilt: -2,
      placeholder: true,
    },
    {
      src: '/assets/images/placeholder-cake.svg',
      alt: 'A pink birthday cake illustration',
      caption: 'Make a little wish',
      note: 'A sweet memory belongs here',
      tilt: 4,
      placeholder: true,
    },
    {
      src: '/assets/images/placeholder-bow.svg',
      alt: 'An elegant pink bow illustration',
      caption: 'Tied with love',
      note: 'A favorite photo can live here',
      tilt: -3,
      placeholder: true,
    },
    {
      src: '/assets/images/placeholder-bloom.svg',
      alt: 'Pink blooming flowers illustration',
      caption: 'Bloom, always',
      note: 'A moment worth keeping',
      tilt: 2,
      placeholder: true,
    },
  ],
  music: {
    src: '/assets/music/birthday-dream.wav',
    title: 'A Little Birthday Dream',
    artist: 'Made for Emaan',
    defaultVolume: 0.45,
  },
  theme: {
    background: '#08070B',
    secondaryBackground: '#110B13',
    primaryPink: '#FF4FA3',
    softPink: '#FFB6D5',
    lightPink: '#FFD9E9',
    white: '#FFF7FB',
  },
}
