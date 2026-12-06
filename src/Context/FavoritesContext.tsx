import {createContext} from 'react'
import type {Game} from '../types/Game'

export type FavoritesContextType = {
  favorites: Game[]
  addFavorite: (game: Game) => void
  removeFavorite: (gameId: number) => void
}

export const FavoritesContext = createContext<FavoritesContextType | null>(null)
