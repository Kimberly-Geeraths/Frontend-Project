import {Container, SimpleGrid, Stack, Text, Title} from '@mantine/core'
import type {FunctionComponent} from 'react'
import {useContext} from 'react'
import {FavoritesContext} from '../Context/FavoritesContext'
import GameCard from '../components/GameCard'

const Favorites: FunctionComponent = () => {
  const favoritesContext = useContext(FavoritesContext)

  if (!favoritesContext) {
    return <Text>Favorites are unavailable.</Text>
  }

  const {favorites, removeFavorite} = favoritesContext

  return (
    <Container size="lg" py="xl">
      <Stack gap="md">
        <Title order={1}>Favorites</Title>
        {favorites.length === 0 ? (
          <Text>You have no favorite games yet.</Text>
        ) : (
          <SimpleGrid cols={{base: 1, sm: 2, md: 3}} spacing="md">
            {favorites.map(game => (
              <GameCard
                key={game.id}
                game={game}
                isFavorite={true}
                OnToggleFavorite={selectedGame => removeFavorite(selectedGame.id)}
              />
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  )
}

export default Favorites
