// Game page info, keyed by the same game id as GAMES (e.g. 'catan').
// Games missing here show "COMING SOON" on the game page.
// video: null → placeholder. To add one: put the file in assets/videos/ and set video: require('../../assets/videos/<file>.mp4') (or a https URL string).
export const GAME_INFO = {
  catan: {
    players: '3–4',
    time: '60–120 min',
    age: '10+',
    designer: 'Klaus Teuber',
    year: 1995,
    overview:
      'Settlers land on the island of Catan and race to build roads, settlements and cities. Each turn the dice decide which tiles produce wood, brick, wool, grain and ore, and players trade freely to get what they need. The first to reach 10 victory points wins.',
    video: null,
  },
};
