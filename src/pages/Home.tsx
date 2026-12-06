import {Button, Container, Paper, SimpleGrid, Stack, Text, Title} from '@mantine/core'
import type {FunctionComponent} from 'react'
import {useNavigate} from 'react-router'

const App: FunctionComponent = () => {
  const navigate = useNavigate()

  return (
    <Container size="md" py="xl">
      <Stack gap="md">
        <Title order={1} ta="center">
          GameVault
        </Title>

        <SimpleGrid cols={{base: 1, sm: 2}} spacing="md">
          <Paper withBorder p="lg" radius="md">
            <Stack gap="sm" align="flex-start">
              <Title order={2}>Explore Games</Title>

              <Text>Discover new games and explore different genres.</Text>

              <Button onClick={() => navigate('/games')}>Explore Games</Button>
            </Stack>
          </Paper>

          <Paper withBorder p="lg" radius="md">
            <Stack gap="sm" align="flex-start">
              <Title order={2}>Your Favorites</Title>

              <Text>Keep track of the games you love. Add games to your favorites and find them all in one place.</Text>

              <Button onClick={() => navigate('/favorites')}>View Favorites</Button>
            </Stack>
          </Paper>
        </SimpleGrid>
      </Stack>
    </Container>
  )
}

export default App
