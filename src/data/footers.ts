import robert from '@/assets/images/robert.png'
import bear from '@/assets/images/bear.png'
import controlly from '@/assets/images/controlly.png'
import spiker from '@/assets/images/spiker.png'
import duck from '@/assets/images/duck.png'
import car from '@/assets/images/car.png'

export interface FooterCharacter {
  image: string
  alt: string
  speech?: string
  sidekick?: boolean
}

export const footers: Record<string, FooterCharacter[]> = {
  home: [
    { image: robert, alt: 'Robert', speech: 'hi' },
    { image: bear, alt: 'Bear', sidekick: true },
  ],
  'arcade-lounge': [
    { image: controlly, alt: 'Controlly', speech: 'play' },
    { image: spiker, alt: 'Spiker', sidekick: true },
  ],
  'learn-while-u-fun': [
    { image: duck, alt: 'Duck', speech: 'learn' },
    { image: car, alt: 'Car', sidekick: true },
  ],
}
