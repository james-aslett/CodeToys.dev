import robert from '@/assets/images/robert.png'
import bear from '@/assets/images/bear.png'
import controlly from '@/assets/images/controlly.png'
import spiker from '@/assets/images/spiker.png'
// import arcadeSidekick from '@/assets/images/arcade-lounge-sidekick.png'
// import learnSidekick from '@/assets/images/learn-while-u-fun-sidekick.png'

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
    { image: controlly, alt: 'Controlly', speech: 'play!' },
    { image: spiker, alt: 'Spiker', sidekick: true },
  ]
  // 'learn-while-u-fun': [
  //   { image: learnMain, alt: 'Learn While-U-Fun character', speech: 'learn!' },
  //   { image: learnSidekick, alt: 'Learn While-U-Fun sidekick', sidekick: true },
  // ],
}
