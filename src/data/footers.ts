import { controllyEyes, duckEyes, robertEyes, type CharacterEyes } from '@/data/characterEyes'
import robert from '@/assets/images/robert.webp'
import bear from '@/assets/images/bear.webp'
import controlly from '@/assets/images/controlly.webp'
import spiker from '@/assets/images/spiker.webp'
import duck from '@/assets/images/duck.webp'
import car from '@/assets/images/car.webp'

export interface FooterCharacter {
  image: string
  alt: string
  speech?: string
  sidekick?: boolean
  /** Makes the eyes follow the mouse */
  eyes?: CharacterEyes
}

export const footers: Record<string, FooterCharacter[]> = {
  home: [
    { image: robert, alt: 'Robert', speech: 'hi', eyes: robertEyes },
    { image: bear, alt: 'Bear', sidekick: true },
  ],
  'arcade-lounge': [
    { image: controlly, alt: 'Controlly', speech: 'play', eyes: controllyEyes },
    { image: spiker, alt: 'Spiker', sidekick: true },
  ],
  'learn-while-u-fun': [
    { image: duck, alt: 'Duck', speech: 'learn', eyes: duckEyes },
    { image: car, alt: 'Car', sidekick: true },
  ],
}
