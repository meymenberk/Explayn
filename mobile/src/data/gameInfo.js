import { CATAN_IMG } from '../../assets/rules/catan';
import { CATAN } from '../content/catan';
import { PISTI } from '../content/pisti';
import { PISTI_IMG } from '../../assets/rules/pisti';

// Game page registry, keyed by the same game id as GAMES (e.g. 'catan'). Games missing here show "COMING SOON".
// Info card: players, time, age, designer (+ year); a missing field is simply not shown.
// rules: { book, images, subtitle, source } = content (src/content/<game>.js) + its art (assets/rules/<game>),
//   the header line under the title plate, and the footer line per section. Without rules only the info card and video show.
// video: null → placeholder. To add one: put the file in assets/videos/ and set video: require('../../assets/videos/<file>.mp4') (or a https URL string).
const bookPages = ({ pages: p }) => `Rulebook ${p.length > 1 ? `pp. ${p[0]}–${p[p.length - 1]}` : `p. ${p[0]}`}`;
// For a traditional game with no official rulebook: sections carry `ref`, the section name on the source site.
const webRef = (site) => ({ ref }) => `Source: ${site} · ${ref}`;

export const GAME_INFO = {
  catan: {
    players: '3–4',
    time: '60–120 min',
    age: '10+',
    designer: 'Klaus Teuber',
    year: 1995,
    video: require('../../assets/videos/catan.mp4'),
    rules: { book: CATAN, images: CATAN_IMG, subtitle: 'RULEBOOK', source: bookPages },
    titlePlate: require('../../assets/images/title-catan.png'), // carved header title (fal.ai); without it the name is engraved text
  },
  pisti: {
    players: '2–4', // pagat.com: 4 in two teams is the standard game; 2, 3 or 4 playing alone are variants
    designer: 'Traditional',
    video: require('../../assets/videos/pisti.mp4'),
    rules: { book: PISTI, images: PISTI_IMG, subtitle: 'RULES', source: webRef('pagat.com') },
    titlePlate: require('../../assets/images/title-pisti.png'), // carved "pişti" (fal.ai Ideogram)
  },
};
