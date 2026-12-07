# Explayn

Board game rules, explained. Pick a game from a pixel-art bookshelf (or scan the QR code on its box) and get a clear rulebook, a how-to-play video and a Game Master chat that answers rule questions.

> Work in progress. QR scanning is simulated in this demo.

## Features

- **Bookshelf menu**: saved and popular shelves, search, and a full library of 9 games.
- **Game pages**: an info card (players, time, age, designer) plus the rules.
  - *Catan* and *Pişti* have full illustrated rulebooks with a chapter list and a how-to-play video.
  - *Chess, Monopoly, UNO, Risk, Ticket to Ride, Okey* and *Tavla* have a short overview page.
- **Game Master chat**: an AI assistant that knows the game's rulebook and can answer about the chapter you are reading.
- **Add new game**: demo-only page, nothing is saved yet.

## Quick start

```bash
cd mobile
npm install
npx expo start --web     # browser preview
npx expo start           # or scan the QR code with Expo Go on a phone
```

The chat backend (Pollinations) blocks browsers, so use a phone or simulator to try it.

## Tech

Expo (React Native) with `react-native-web`, Press Start 2P and Special Elite fonts, `expo-video`. Artwork is generated with [fal.ai](https://fal.ai); the Catan rulebook images are cropped from the official rulebook PDF.

## Project layout

```
mobile/
  App.js              app state and screen transitions
  src/screens/        MainMenu, Library, GamePage, AddGamePage
  src/components/     shelf, spines, scanner, chat, rulebook blocks
  src/content/        rules text per game (catan.js, pisti.js)
  src/data/           game info and the chat's rulebook text
  src/api/askBot.js   Game Master chat backend
  assets/             images, videos, rulebook art
  scripts/            image generation and cropping scripts
```

## Configuration

Secrets go in a git-ignored `.env` at the repo root.

| Variable | Used for |
|---|---|
| `FAL_KEY` | fal.ai image generation (`mobile/scripts/gen-images.mjs`) only |
| `EXPO_PUBLIC_CHAT_URL` | optional: your own chat server instead of Pollinations |

## Roadmap

- Real camera QR scanning
- Rule videos for the remaining games
- Our own chat server (never ship an API key inside the app)
- Full rulebooks for the short-page games
