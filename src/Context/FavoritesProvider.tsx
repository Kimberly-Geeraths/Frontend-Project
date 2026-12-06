import type {ReactNode} from 'react'
import {useState} from 'react'
import type {Game} from '../types/Game'
import {FavoritesContext} from './FavoritesContext'

type Props = {
  children: ReactNode
}

export const FavoritesProvider = ({children}: Props) => {
  const [favorites, setFavorites] = useState<Game[]>([])

  const addFavorite = (game: Game) => {
    setFavorites(current => (current.some(favorite => favorite.id === game.id) ? current : [...current, game]))
  }

  const removeFavorite = (id: number) => {
    setFavorites(current => current.filter(game => game.id !== id))
  }

  return (
    <FavoritesContext.Provider value={{favorites, addFavorite, removeFavorite}}>{children}</FavoritesContext.Provider>
  )
}
