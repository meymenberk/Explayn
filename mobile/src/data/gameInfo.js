import { CATAN_IMG } from '../../assets/rules/catan';
import { CATAN } from '../content/catan';

// Game page info, keyed by the same game id as GAMES (e.g. 'catan').
// Games missing here show "COMING SOON" on the game page.
// rules: { book, images } = rulebook content (src/content) + its PDF crops (assets/rules); without it only the info card and video show.
// video: null → placeholder. To add one: put the file in assets/videos/ and set video: require('../../assets/videos/<file>.mp4') (or a https URL string).
export const GAME_INFO = {
  catan: {
    players: '3–4',
    time: '60–120 min',
    age: '10+',
    designer: 'Klaus Teuber',
    year: 1995,
    video: null,
    rules: { book: CATAN, images: CATAN_IMG },
    titlePlate: require('../../assets/images/title-catan.png'), // carved header title (fal.ai); without it the name is engraved text
  },
};
