import robert from '@/assets/images/robert.png'
import bear from '@/assets/images/bear.png'
// placeholders: swap these for the real section characters when they exist
import arcadeMain from '@/assets/images/placeholders/arcade-lounge-main.svg'
import arcadeSidekick from '@/assets/images/placeholders/arcade-lounge-sidekick.svg'
import learnMain from '@/assets/images/placeholders/learn-while-u-fun-main.svg'
import learnSidekick from '@/assets/images/placeholders/learn-while-u-fun-sidekick.svg'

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
  // 'arcade-lounge': [
  //   { image: arcadeMain, alt: 'Arcade Lounge character', speech: 'play!' },
  //   { image: arcadeSidekick, alt: 'Arcade Lounge sidekick', sidekick: true },
  // ],
  // 'learn-while-u-fun': [
  //   { image: learnMain, alt: 'Learn While-U-Fun character', speech: 'learn!' },
  //   { image: learnSidekick, alt: 'Learn While-U-Fun sidekick', sidekick: true },
  // ],
}
