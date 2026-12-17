import BaguettrisButton from '@/assets/images/baguettris-btn.png'
import SoleDestroyingButton from '@/assets/images/sole-destroying-btn.png'
import CarrionCampingButton from '@/assets/images/carrion-camping-btn.png'
import VueDiveButton from '@/assets/images/vue-dive-btn.png'
import VuetingRangeButton from '@/assets/images/vueting-range-btn.png'
import YappyNerdButton from '@/assets/images/yappy-nerd-btn.png'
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
  { path: 'baguettris', title: 'Baguettris', section: 'arcade-lounge', image: BaguettrisButton },
  { path: 'yappy-nerd', title: 'Yappy Nerd', section: 'arcade-lounge', image: YappyNerdButton },
  { path: 'sole-destroying', title: 'Sole Destroying', section: 'arcade-lounge', image: SoleDestroyingButton },
  { path: 'carrion-camping', title: 'Carrion Camping', section: 'arcade-lounge', image: CarrionCampingButton },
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
