import {Button, Card, Image, Stack, Text} from '@mantine/core'
import type {FunctionComponent} from 'react'
import type {Game} from '../types/Game'

interface GameCardProps {
  game: Game
  isFavorite: boolean
  OnToggleFavorite: (game: Game) => void
}

const GameCard: FunctionComponent<GameCardProps> = ({game, isFavorite, OnToggleFavorite}) => {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="sm">
        <Image src={game.image} alt={`Cover of ${game.name}`} h={250} fit="contain" />
        <Text fw={700}>{game.name}</Text>
        <Text>Genre: {game.genre}</Text>
        <Text>Release Year: {game.releaseYear}</Text>

        <Button variant={isFavorite ? 'filled' : 'outline'} onClick={() => OnToggleFavorite(game)}>
          {isFavorite ? 'Remove favorite' : 'Add favorite'}
        </Button>
      </Stack>
    </Card>
  )
}
export default GameCard
