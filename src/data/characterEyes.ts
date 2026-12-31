/** Moving eyes for a character, using its picture's own pixel positions */
export interface CharacterEyes {
  width: number
  height: number
  eyes: {
    /** Hides the drawn pupil */
    cover: string
    coverColor: string
    /** The pupil's outline, around 0,0, and how thick to draw it */
    pupil: string
    thickness: number
    /** The centre of the eye, and how far the pupil can move from it */
    x: number
    y: number
    reachX: number
    reachY: number
  }[]
}

const DOT = 'M0 0h.01'

const robertEye = {
  coverColor: '#fbfbfb',
  pupil: 'M-1.75 -3h3.5v6h-3.5z',
  thickness: 4,
  reachX: 4.2,
  reachY: 3.4,
}

export const robertEyes: CharacterEyes = {
  width: 159,
  height: 300,
  eyes: [
    { ...robertEye, cover: 'M56 69 70.3 68.8 69.8 84.2 55 84.4z', x: 62.8, y: 76.6 },
    { ...robertEye, cover: 'M84.5 68.7 99.6 68.9 99.1 83.9 83.7 83.7z', x: 91.7, y: 76.4 },
  ],
}

export const controllyEyes: CharacterEyes = {
  width: 373,
  height: 300,
  eyes: [
    {
      cover: 'M147 120a12.7 12.7 0 1 0 25.4 0a12.7 12.7 0 1 0 -25.4 0z',
      coverColor: '#e9e7e6',
      pupil: DOT,
      thickness: 21,
      x: 157.3,
      y: 124.1,
      reachX: 11.5,
      reachY: 11,
    },
    {
      cover: 'M267 131.2a20.9 20.9 0 1 0 41.8 0a20.9 20.9 0 1 0 -41.8 0z',
      coverColor: '#e9e7e6',
      pupil: 'M-8.5 -8 8.5 8M8.5 -8 -8.5 8',
      thickness: 6,
      x: 287.8,
      y: 131.4,
      reachX: 8,
      reachY: 7.5,
    },
  ],
}

export const duckEyes: CharacterEyes = {
  width: 261,
  height: 300,
  eyes: [
    {
      cover: 'M105.5 58.4a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z',
      coverColor: '#f7f4ee',
      pupil: DOT,
      thickness: 20,
      x: 118.5,
      y: 58.5,
      reachX: 12,
      reachY: 12,
    },
  ],
}
