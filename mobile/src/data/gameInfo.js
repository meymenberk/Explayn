import { CATAN_IMG } from '../../assets/rules/catan';
import { CATAN } from '../content/catan';
import { PISTI } from '../content/pisti';
import { PISTI_IMG } from '../../assets/rules/pisti';

// Game page registry, keyed by the same game id as GAMES (e.g. 'catan'). Games missing here show "COMING SOON".
// Info card: players, time, age, designer (+ year); a missing field is simply not shown.
// rules: { book, images, subtitle, source } = content (src/content/<game>.js) + its art (assets/rules/<game>),
//   the header line under the title plate, and the footer line per section. Without rules only the info card and video show.
// overview: { text, facts, scene } = short page for games without a rulebook (no video, chapters or Ask buttons): a few sentences,
//   quick bullets and one fal.ai scene (assets/images/scene-<game>.webp, see gen-images.mjs).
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
  chess: {
    players: '2',
    designer: 'Traditional',
    overview: {
      text: "Chess is a two-player strategy game on an 8×8 board. Each side starts with 16 pieces: a king, a queen, two rooks, two bishops, two knights and eight pawns. White moves first and the players alternate turns. You win by checkmate: attacking the opponent's king so that it cannot escape capture.",
      facts: [
        "Each piece type moves in its own way; pawns move forward and capture diagonally.",
        "A king in danger is in check and must get out of it at once.",
        "A game can also end in a draw, for example by stalemate or when neither side can force checkmate.",
      ],
      scene: require('../../assets/images/scene-chess.webp'),
    },
  },
  monopoly: {
    players: '2–8',
    age: '8+',
    designer: 'Parker Brothers',
    year: 1935,
    overview: {
      text: "Monopoly is a property-trading game. Roll two dice, move around the board and buy the properties you land on. Other players pay you rent when they land there, and you can build houses and hotels to raise it. You win by being the last player left after everyone else goes bankrupt.",
      facts: [
        "Complete a colour group to start building houses and hotels.",
        "Chance and Community Chest cards can help or hurt you.",
        "Landing on Go To Jail sends you to jail.",
      ],
      scene: require('../../assets/images/scene-monopoly.webp'),
    },
  },
  uno: {
    players: '2–10',
    age: '7+',
    designer: 'Merle Robbins',
    year: 1971,
    overview: {
      text: "UNO is a fast shedding card game. On your turn, play a card that matches the top card of the discard pile by colour or by number, or draw a card. The first player to get rid of all their cards wins the round.",
      facts: [
        "Say “UNO” when you are down to one card.",
        "Action cards: Skip, Reverse and Draw Two; Wild cards let you pick the colour.",
        "A standard deck has 108 cards.",
      ],
      scene: require('../../assets/images/scene-uno.webp'),
    },
  },
  risk: {
    players: '2–6',
    age: '10+',
    designer: 'Albert Lamorisse',
    year: 1957,
    overview: {
      text: "Risk is a strategy game of world conquest. On your turn you collect reinforcements, place armies on your territories and attack your neighbours, with dice deciding every battle. You win by conquering the whole map and eliminating all other players.",
      facts: [
        "The map has 42 territories on 6 continents.",
        "Holding a whole continent earns extra reinforcements.",
        "Attackers and defenders roll dice; the higher rolls win.",
      ],
      scene: require('../../assets/images/scene-risk.webp'),
    },
  },
  ticket: {
    players: '2–5',
    time: '30–60 min',
    age: '8+',
    designer: 'Alan R. Moon',
    year: 2004,
    overview: {
      text: "Ticket to Ride is a railway-building game. Collect coloured train cards, then use them to claim routes between cities on the map. Complete the Destination Tickets you hold to score bonus points. When the game ends, the player with the most points wins.",
      facts: [
        "Each player starts with 45 train cars.",
        "Longer routes score more points.",
        "A Destination Ticket you fail to complete costs you points at the end.",
      ],
      scene: require('../../assets/images/scene-ticket.webp'),
    },
  },
  okey: {
    players: '4',
    designer: 'Traditional',
    overview: {
      text: "Okey is a popular Turkish tile game for four players, played with 106 tiles. Each player holds a rack of 14 tiles and draws and discards one tile per turn. You win by arranging all your tiles into valid runs and sets, then discarding your last tile.",
      facts: [
        "Tiles come in four colours, numbered 1 to 13, two of each.",
        "The okey tile acts as a wild tile that can stand in for any other tile.",
        "The dealer starts with 15 tiles and discards first.",
      ],
      scene: require('../../assets/images/scene-okey.webp'),
    },
  },
  tavla: {
    players: '2',
    designer: 'Traditional',
    overview: {
      text: "Tavla is the Turkish backgammon: a two-player race game played on a board with 24 points, using dice. Each player has 15 checkers and moves them around the board according to the dice. You win by being the first to bear off all your checkers.",
      facts: [
        "You roll two dice and move your checkers by the numbers shown.",
        "Checkers can be hit and have to re-enter the board.",
        "Rolling doubles lets you move four times.",
      ],
      scene: require('../../assets/images/scene-tavla.webp'),
    },
  },
};
