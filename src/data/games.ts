import BaguettrisButton from '@/assets/images/baguettris-btn.webp'
import SoleDestroyingButton from '@/assets/images/sole-destroying-btn.webp'
import CarrionCampingButton from '@/assets/images/carrion-camping-btn.webp'
import VueDiveButton from '@/assets/images/vue-dive-btn.webp'
import VuetingRangeButton from '@/assets/images/vueting-range-btn.webp'
import YappyNerdButton from '@/assets/images/yappy-nerd-btn.webp'
import { useHighScores } from '@/composables/useHighScores'

export type GameSection = 'arcade-lounge' | 'learn-while-u-fun'

export interface Game {
  /** URL path and folder name under public/games/ */
  path: string
  title: string
  section: GameSection
  image: string
}

/** Every game on the site. Adding one here creates its route and its button. */
export const games: Game[] = [
  { path: 'carrion-camping', title: 'Carrion Camping', section: 'arcade-lounge', image: CarrionCampingButton },
  { path: 'sole-destroying', title: 'Sole Destroying', section: 'arcade-lounge', image: SoleDestroyingButton },
  { path: 'baguettris', title: 'Baguettris', section: 'arcade-lounge', image: BaguettrisButton },
  { path: 'yappy-nerd', title: 'Yappy Nerd', section: 'arcade-lounge', image: YappyNerdButton },
  { path: 'vue-dive', title: 'Vue Dive', section: 'learn-while-u-fun', image: VueDiveButton },
  { path: 'vueting-range', title: 'Vueting Range', section: 'learn-while-u-fun', image: VuetingRangeButton },
]

export const gameSrc = (game: Game) => `/games/${game.path}/${game.path}-game.html`

export const gameButtons = (section: GameSection) =>
  games
    .filter((game) => game.section === section)
    .map((game) => ({
      to: `/${game.path}`,
      image: game.image,
      alt: game.title,
      best: useHighScores().bests.value[game.path],
    }))
