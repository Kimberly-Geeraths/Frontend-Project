import {Button, Group} from '@mantine/core'
import type {FunctionComponent} from 'react'
import {Link, Route, Routes} from 'react-router'
import Favorites from './pages/Favorites'
import Games from './pages/Games'
import Home from './pages/Home'

const App: FunctionComponent = () => {
  return (
    <>
      <Group p="md">
        <Button component={Link} to="/">
          Home
        </Button>
        <Button component={Link} to="/games">
          Games
        </Button>
        <Button component={Link} to="/favorites">
          Favorites
        </Button>
      </Group>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </>
  )
}

export default App
