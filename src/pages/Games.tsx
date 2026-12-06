import {Container, SimpleGrid, Stack, Text, TextInput, Title} from '@mantine/core'
import {useQuery} from '@tanstack/react-query'
import type {FunctionComponent} from 'react'
import {useContext, useState} from 'react'
import {FavoritesContext} from '../Context/FavoritesContext'
import GameCard from '../components/GameCard'
import type {Game} from '../types/Game'

const fetchGames = async (): Promise<Game[]> => {
  const response = await fetch('/games.json')

  if (!response.ok) {
    throw new Error('Failed to fetch games')
  }

  return response.json()
}

const Games: FunctionComponent = () => {
  const [search, setSearch] = useState('')
  const favoritesContext = useContext(FavoritesContext)

  const {data, isLoading, isError} = useQuery({
    queryKey: ['games'],
    queryFn: fetchGames,
  })

  const filteredGames = data?.filter(game => game.name.toLowerCase().includes(search.toLowerCase()))

  if (isLoading) {
    return <Text>Loading games...</Text>
  }
  if (isError) {
    return <Text>Something went wrong.</Text>
  }
  if (!favoritesContext) {
    return <Text>Favorites are unavailable.</Text>
  }

  const {favorites, addFavorite, removeFavorite} = favoritesContext

  return (
    <Container size="lg" py="xl">
      <Stack gap="md">
        <Title order={1}>Games</Title>
        <TextInput
          label="Search games"
          placeholder="Enter a game name"
          value={search}
          onChange={event => setSearch(event.currentTarget.value)}
        />
        <SimpleGrid cols={{base: 1, sm: 2, md: 3}} spacing="md">
          {filteredGames?.map(game => {
            const isFavorite = favorites.some(favorite => favorite.id === game.id)

            return (
              <GameCard
                key={game.id}
                game={game}
                isFavorite={isFavorite}
                OnToggleFavorite={selectedGame =>
                  isFavorite ? removeFavorite(selectedGame.id) : addFavorite(selectedGame)
                }
              />
            )
          })}
        </SimpleGrid>
      </Stack>
    </Container>
  )
}

export default Games
