// PİŞTİ rules, in English. Only source: John McLeod's Pişti page on pagat.com (copy + date in mobile/assets/rules/pisti/SOURCE.md).
// Written in our own words, not copied. Same shape as CATAN, except each section has `ref` (the pagat section name) instead of `pages`:
// PISTI = { summary: [string], sections: [{ id, title, ref, blocks: [
//   {type:'p',text} | {type:'example',title?,text,image?} | {type:'image',key,caption?} | {type:'list',items:[string]} ] }] }
// Image keys: the agreed PISTI_IMG keys. The art is being made by G7 (in progress); mobile/assets/rules/pisti/<key>.webp and index.js do not exist yet.
// Pagat's standard game (4 players in partnerships, play goes anticlockwise) is the main rules; everything else is in `variants`.

export const PISTI = {
  summary: [
    'Turkish fishing game for 4 players in two teams (partners sit opposite), with a standard 52-card deck. Play goes anticlockwise (to the right).',
    'Play one card at a time onto the central pile. Match the rank of the top card, or play a jack, to take the whole pile.',
    'Taking a pile of just one card with a matching card is a pişti: 10 bonus points. A jack taking a lone jack is a double pişti: 20.',
    'Points for captured cards: each jack 1, each ace 1, the 2 scores 2, the 10 scores 3, most cards 3.',
    'The first team to reach 151 points at the end of a hand wins.',
  ],
  sections: [
    {
      id: 'goal',
      title: 'Goal of the Game',
      ref: 'Introduction',
      blocks: [
        { type: 'p', text: 'Pişti (say "pishti"), also called Pişpirik, is a popular Turkish card game. Players take turns adding a card to a pile in the middle of the table. You win the pile by matching the card on top of it, or by playing a jack.' },
        { type: 'p', text: 'Certain captured cards are worth points, and so is taking more cards than the other side. The big prize is a pişti (Turkish for "cooked"): capturing a pile that holds only one card. Over several hands, the first team to 151 points wins.' },
      ],
    },
    {
      id: 'cards_players',
      title: 'Cards and Players',
      ref: 'Introduction',
      blocks: [
        { type: 'image', key: 'deck_fan', caption: 'A standard 52-card deck' },
        { type: 'p', text: 'You need one standard 52-card deck. Suits do not matter for capturing; only the rank counts.' },
        { type: 'p', text: 'The usual game is for 4 players in two partnerships, with partners sitting opposite each other. Everything a player captures belongs to their team.' },
        { type: 'p', text: 'Play goes anticlockwise: the next player is the one on your right. The deal also starts on the dealer’s right, and after each hand the turn to deal passes to the right.' },
        { type: 'p', text: 'Two players, three players, or four players each playing for themselves are also possible; see Variants.' },
      ],
    },
    {
      id: 'deal',
      title: 'Cut and Deal',
      ref: 'Cut and First Deal',
      blocks: [
        { type: 'p', text: 'Shuffling is the dealer’s job; cutting falls to the player on the dealer’s left. That player lifts the upper part of the deck and checks the card at its underside, since after the cut it becomes the deck’s last card. A jack may not stay there: they go on card by card until a non-jack turns up and leave that one at the bottom.' },
        { type: 'p', text: 'Once the deck is put back together, the dealer places 4 cards face down in the centre, then hands 4 cards to each player in turn, beginning on the dealer’s right; the dealer is served last.' },
        { type: 'p', text: 'The undealt cards form the stock, set face down at the side. Its last card, the non-jack picked during the cut, is turned face up and slid sideways under the stock where all players can see it.' },
        { type: 'p', text: 'To open the pile, the dealer flips one of the 4 centre cards. A jack cannot open it, so further centre cards are flipped until a non-jack appears. Should all 4 be jacks, the cards are dealt again.' },
        { type: 'image', key: 'ex_deal', caption: '4 cards to each player (two players shown), 4 to the middle with the top one face up' },
      ],
    },
    {
      id: 'play',
      title: 'Play',
      ref: 'The Play',
      blocks: [
        { type: 'p', text: 'The player on the dealer’s right starts, and turns go anticlockwise. On your turn, play one card from your hand face up on top of the pile.' },
        {
          type: 'list',
          items: [
            'Same rank as the top card: your team takes the whole pile.',
            'A jack: your team takes the whole pile, whatever is on top.',
            'Anything else: your card simply stays on top of the pile.',
          ],
        },
        { type: 'image', key: 'ex_capture', caption: 'A matching card takes the pile' },
        { type: 'example', title: 'Example', text: 'The pile is topped by a 7. You play a 7 and your team takes every card in the pile. If you had played a 9 instead, the 9 would just sit on top and the next player would need a 9 or a jack.' },
        { type: 'image', key: 'card_jack', caption: 'A jack takes any pile' },
        { type: 'example', title: 'Example', text: 'A pile of five cards is topped by the 9 of spades. You play a jack and take all six cards.', image: 'ex_jack_capture' },
        { type: 'p', text: 'Captured cards are kept face down in front of one member of the team. After a capture the table is empty, and the next player starts a new pile with any card.' },
        { type: 'p', text: 'The team that makes the first capture also gets the cards dealt face down to the middle at the start. Both partners may look at them; the other team may not.' },
      ],
    },
    {
      id: 'further_deals',
      title: 'Further Deals and End of the Hand',
      ref: 'Further Deals',
      blocks: [
        { type: 'p', text: 'When everyone has played all 4 cards, the dealer gives each player 4 more from the stock (nothing more goes to the middle), and play continues. This repeats until the stock is used up. With 4 players that takes three deals in all, and the dealer’s last packet includes the face-up bottom card.' },
        { type: 'p', text: 'When the last cards have been played, any cards still in the pile go to the team that made the last capture. The hand is over and both teams count their points.' },
      ],
    },
    {
      id: 'pisti',
      title: 'Pişti',
      ref: 'Pişti',
      blocks: [
        { type: 'p', text: 'A pişti happens when the pile holds just one card and the next player wins it with a card of matching rank (a jack does not count for this). It earns that team 10 extra points. To remember it at scoring time, the winning card is kept face up among the team’s captured cards.' },
        { type: 'example', title: 'Example', text: 'Your opponent starts a new pile with a 5. You play a 5 and take it: pişti, 10 points.', image: 'ex_pisti' },
        { type: 'p', text: 'Double pişti: if the pile is a single jack and you take it with another jack, it scores 20 points.' },
        { type: 'image', key: 'ex_jack_pisti', caption: 'A jack on a lone jack: double pişti (20)' },
        { type: 'p', text: 'A pişti can happen at any point in the hand, with two exceptions: the very first card of the hand (played by the player on the dealer’s right, taking the starting middle cards) and the very last card of the hand (played by the dealer) never score a pişti.' },
        { type: 'p', text: 'A jack played on a single card that is not a jack takes the card normally but is not a pişti.' },
      ],
    },
    {
      id: 'scoring',
      title: 'Scoring',
      ref: 'Scoring',
      blocks: [
        { type: 'p', text: 'After each hand, each team scores for the cards it captured and for its piştis:' },
        {
          type: 'list',
          items: [
            'Each jack: 1 point',
            'Each ace: 1 point',
            'The 2: 2 points',
            'The 10: 3 points',
            'Most cards captured: 3 points',
            'Each pişti: 10 points (double pişti: 20)',
          ],
        },
        { type: 'image', key: 'card_ace', caption: 'Every ace is worth 1 point' },
        { type: 'p', text: 'Without piştis, a hand is worth 16 points in total. If both teams take exactly 26 cards, nobody gets the 3 points for most cards.' },
        { type: 'example', title: 'Example', text: 'Your team captured 30 cards, including 2 aces, 2 jacks, the 2 and the 10, and made one pişti: 2 + 2 + 2 + 3 + 3 (most cards) + 10 = 22 points. The other team, with 22 cards including the other 2 aces and 2 jacks, scores 2 + 2 = 4. Together that is the 16 card points plus the 10 for the pişti.', image: 'ex_scoring' },
      ],
    },
    {
      id: 'game_end',
      title: 'Winning the Game',
      ref: 'Scoring',
      blocks: [
        { type: 'p', text: 'Scores carry over from hand to hand, and the deal passes to the right after each hand.' },
        { type: 'p', text: 'At the end of any hand, a team on 151 points or more has won. Should both teams get there in the same hand, the higher total wins.' },
        { type: 'p', text: 'Traditionally the score is kept on paper with tally marks for each ten (five tens drawn as a closed "gate" make fifty) and the leftover units written underneath; any score sheet works.' },
      ],
    },
    {
      id: 'variants',
      title: 'Variants (not the standard rules)',
      ref: 'Variations',
      blocks: [
        { type: 'p', text: 'These are variations described on pagat. Agree before playing which ones you use.' },
        { type: 'p', text: 'Other player counts: Pişti is often played by two players, or by four each playing alone, with exactly the same rules. Three can also play, each keeping their own score.' },
        { type: 'p', text: 'Bluffing: When the pile is a single card, the next player may play a card face down on it and claim a pişti.' },
        {
          type: 'list',
          items: [
            'If the player of the first card believes it, it counts as a pişti for 10 points and the hidden card is not shown.',
            'If they challenge and the card really matches, the pişti scores double: 20 points.',
            'If they challenge and it was a bluff, the challenger’s team scores 20 points, both cards stay on the table, and play goes on.',
            'Bluffing when the face-up card is a jack: you score 20 for a double pişti if believed; if not, the score is doubled to 40.',
          ],
        },
        { type: 'p', text: 'Jack on jack: Some rule descriptions do not mention the double pişti. Some players may score a jack taking a lone jack as an ordinary pişti (10), or not as a pişti at all.' },
      ],
    },
  ],
};
