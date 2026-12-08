# GameVault

[Nederlands](#nederlands) | [English](#english)

---

## Nederlands

### Over het project

GameVault is een webapplicatie waarin gebruikers videogames kunnen ontdekken, zoeken en toevoegen aan hun persoonlijke favorietenlijst.

De applicatie is ontwikkeld met React en TypeScript als onderdeel van de permanente evaluatie voor het vak Frontend Frameworks binnen mijn opleiding Graduaat Programmeren aan Thomas More.

### Functionaliteiten

- Homepagina met navigatie naar games en favorieten
- Overzicht van videogames met afbeeldingen, genres en releasejaren
- Zoekfunctie die games filtert op naam
- Games toevoegen aan en verwijderen uit de favorietenlijst
- Aparte pagina voor favoriete games
- Voorkomen van dubbele favorieten
- Dynamisch ophalen van gegevens uit een JSON-bestand
- Loading states en foutafhandeling
- Herbruikbare React-componenten
- Responsive layout
- Dark mode als standaardthema

### Gebruikte technologieën

| Technologie | Toepassing |
|---|---|
| React | Frontendontwikkeling |
| TypeScript | Typeveiligheid |
| Mantine UI | UI-componenten en vormgeving |
| TanStack Query | Ophalen en beheren van gegevens |
| React Router | Navigatie tussen pagina's |
| React Context API | Gedeeld state management |
| Vite | Development server en build tool |
| Biome | Linting en code formatting |
| pnpm | Package management |
| Git & GitHub | Versiebeheer |

### Projectstructuur

```text
GameVault/
├── public/
│   ├── images/
│   └── games.json
├── src/
│   ├── assets/
│   ├── components/
│   │   └── GameCard.tsx
│   ├── Context/
│   │   ├── FavoritesContext.tsx
│   │   └── FavoritesProvider.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Games.tsx
│   │   └── Favorites.tsx
│   ├── types/
│   │   └── Game.ts
│   ├── App.tsx
│   └── main.tsx
├── biome.json
├── package.json
└── vite.config.ts
```

### Installatie

Zorg ervoor dat Node.js en pnpm geïnstalleerd zijn.

Clone of download deze repository en open de projectmap in een terminal.

Installeer de dependencies:

```bash
pnpm install
```

Start de development server:

```bash
pnpm dev
```

Open de URL die in de terminal wordt weergegeven.

Maak een production build:

```bash
pnpm build
```

### Leerdoelen

Tijdens dit project heb ik ervaring opgedaan met:

- Frontendontwikkeling met React en TypeScript
- Functionele componenten en props
- React Hooks, waaronder useState en useContext
- Gedeeld state management met de Context API
- Asynchroon ophalen van gegevens met TanStack Query
- Client-side routing
- Dynamisch filteren van gegevens
- Responsive webdesign met Mantine UI
- TypeScript types en interfaces
- Linting en code formatting met Biome

### Huidige projectstatus

GameVault is een frontendapplicatie die gebruikmaakt van een lokaal JSON-bestand als databron. Favorieten worden bijgehouden in de React-state en worden niet permanent opgeslagen na het vernieuwen van de pagina.

---

## English

### About the Project

GameVault is a web application that allows users to discover, search and add video games to their personal favorites list.

The application was developed using React and TypeScript as part of the continuous assessment for the Frontend Frameworks course during my Associate Degree in Programming at Thomas More.

### Features

- Homepage with navigation to games and favorites
- Video game overview with images, genres and release years
- Search functionality that filters games by name
- Add and remove games from the favorites list
- Dedicated favorites page
- Prevention of duplicate favorites
- Dynamic data fetching from a JSON file
- Loading states and error handling
- Reusable React components
- Responsive layout
- Dark mode as the default theme

### Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Type safety |
| Mantine UI | UI components and styling |
| TanStack Query | Data fetching and management |
| React Router | Page navigation |
| React Context API | Shared state management |
| Vite | Development server and build tool |
| Biome | Linting and code formatting |
| pnpm | Package management |
| Git & GitHub | Version control |

### Project Structure

```text
GameVault/
├── public/
│   ├── images/
│   └── games.json
├── src/
│   ├── assets/
│   ├── components/
│   │   └── GameCard.tsx
│   ├── Context/
│   │   ├── FavoritesContext.tsx
│   │   └── FavoritesProvider.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Games.tsx
│   │   └── Favorites.tsx
│   ├── types/
│   │   └── Game.ts
│   ├── App.tsx
│   └── main.tsx
├── biome.json
├── package.json
└── vite.config.ts
```

### Getting Started

Make sure Node.js and pnpm are installed.

Clone or download this repository and open the project folder in a terminal.

Install the dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open the URL displayed in the terminal.

Create a production build:

```bash
pnpm build
```

### Learning Objectives

During this project, I gained practical experience with:

- Frontend development using React and TypeScript
- Functional components and props
- React Hooks, including useState and useContext
- Shared state management using the Context API
- Asynchronous data fetching with TanStack Query
- Client-side routing
- Dynamic data filtering
- Responsive web design using Mantine UI
- TypeScript types and interfaces
- Linting and code formatting using Biome

### Current Project Status

GameVault is a frontend application that uses a local JSON file as its data source. Favorites are managed through React state and are not permanently stored after refreshing the page.

---

## Author

**Kimberly Geeraths**

Programming student at Thomas More.
