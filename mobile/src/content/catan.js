// CATAN (base game) rules, in English. Only source: mobile/assets/rules/catan/Catan.pdf (official Turkish rulebook, 12 pages).
// Written in our own words, not copied or literally translated from the booklet. `pages` = PDF page number (same as the printed number).
// Shape (contract with the UI, ask before changing):
// CATAN = { summary: [string], sections: [{ id, title, pages: [n], blocks: [
//   {type:'p',text} | {type:'example',title?,text,image?} | {type:'image',key,caption?} |
//   {type:'cost',label,items:[key],result?:key} | {type:'list',items:[string]} ] }] }
// Image keys: CATAN_IMG / mobile/assets/rules/catan/manifest.json.
// Card names follow the Turkish booklet (e.g. İcat = Invention), with the Turkish name in brackets once.

export const CATAN = {
  summary: [
    'Goal: the first player to reach 10 Victory Points wins.',
    'On your turn, roll both dice. Every hex showing that number produces: each settlement touching it earns 1 resource card, each city 2 (for every player).',
    'On a 7 nobody produces: anyone with more than 7 cards returns half, and the roller moves the Robber and steals 1 random card from an opponent.',
    'Then trade (with players, the bank at 4:1, or harbors at 3:1 or 2:1) and build, in any order.',
    'Road = Brick + Lumber. Settlement = Brick + Lumber + Wool + Grain. City = 2 Grain + 3 Ore. Development Card = Wool + Grain + Ore.',
    'Points: settlement 1, city 2, Victory Point card 1, Longest Road 2, Largest Army 2.',
  ],
  sections: [
    {
      id: 'goal',
      title: 'Goal of the Game',
      pages: [2],
      blocks: [
        { type: 'p', text: 'You have just landed on the island of Catan. Gather its five resources (Lumber, Brick, Ore, Wool, Grain) through lucky dice rolls and clever trades, and spread out by building settlements, cities and roads. Opponents may claim the spot you wanted first, and the Robber can take your resources.' },
        { type: 'p', text: 'The first player to reach 10 Victory Points wins. You score by building settlements and cities, buying Development Cards, and earning the Longest Road or Largest Army card.' },
      ],
    },
    {
      id: 'contents',
      title: 'Box Contents',
      pages: [3],
      blocks: [
        {
          type: 'list',
          items: [
            '6 frame pieces (the harbors are printed on them)',
            '19 terrain hexes: 3 Hills, 4 Forest, 4 Pasture, 4 Fields, 3 Mountains, 1 Desert',
            '18 number tokens: one each of 2 and 12, two each of 3 to 11 (no 7)',
            '16 cities, 20 settlements, 60 roads (4 colors; per color 4 cities, 5 settlements, 15 roads)',
            '1 Robber figure and 2 dice',
            '4 Building Cost cards and 2 special cards (Longest Road, Largest Army)',
            '25 Development Cards: 14 Knight, 5 Victory Point, 2 Monopoly, 2 Road Building, 2 Invention',
            '95 resource cards: 19 each of Brick, Lumber, Wool, Grain and Ore',
            '2 card trays and 4 figure boxes (assemble the boxes in number order before your first game)',
          ],
        },
        { type: 'image', key: 'frame_pieces', caption: 'The 6 frame pieces' },
        { type: 'image', key: 'number_tokens', caption: 'The 18 number tokens' },
        { type: 'image', key: 'cost_card', caption: 'Building Cost card' },
      ],
    },
    {
      id: 'setup',
      title: 'Setup for Your First Game',
      pages: [4, 5],
      blocks: [
        { type: 'p', text: 'For your first game, use the ready-made starting map shown in the booklet.' },
        { type: 'image', key: 'ex_setup_map', caption: 'First-game map' },
        { type: 'p', text: '1. Frame: Join the frame pieces so that matching numbers on their edges sit next to each other.' },
        { type: 'p', text: '2. Terrain hexes: Lay out the hexes as on the map. Apart from the Desert, each terrain produces one resource: Hills [Taş Ocağı] → Brick, Forest → Lumber, Pasture → Wool, Fields → Grain, Mountains → Ore. The Desert produces nothing.' },
        { type: 'image', key: 'ex_terrain_resources', caption: 'Each terrain and its resource' },
        { type: 'p', text: '3. Number tokens: Place the tokens on the hexes as on the map. The Desert gets no token.' },
        { type: 'p', text: '4. Robber: The Robber starts on the Desert.' },
        { type: 'p', text: '5. Player pieces: Everyone picks a color and puts 2 settlements and 2 roads of that color where the map shows them. Your remaining 3 settlements, 4 cities and 13 roads stay in front of you. With 3 players, the white pieces go back in the box.' },
        { type: 'p', text: '6. Everything else: Sort the resource cards by type and put them face up in the card tray. Shuffle the Development Cards and put them face down in the tray’s last empty slot. Everyone takes a Building Cost card. Put the Longest Road and Largest Army cards next to the map, and the dice where everyone can reach them.' },
        { type: 'p', text: '7. Starting resources: Each player takes 1 card of the matching resource for every hex touching their settlement marked with a white star. These cards are your starting hand; keep your hand hidden for the whole game.' },
        { type: 'example', title: 'Example', text: 'Blue’s starred settlement touches Hills, Mountains and Fields. Blue starts the game with 1 Brick, 1 Ore and 1 Grain.' },
        { type: 'p', text: '8. Who starts: Everyone rolls both dice; the highest roll goes first. Play passes clockwise.' },
      ],
    },
    {
      id: 'turn',
      title: 'Turn Overview',
      pages: [6],
      blocks: [
        { type: 'p', text: 'Play goes clockwise. On your turn you do two phases in order:' },
        {
          type: 'list',
          items: [
            '1. Resource production: Roll the dice; depending on the result, every player may gain resources. On a 7 the Robber comes into play.',
            '2. Trade and build: Trade with players, the bank or harbors; build roads, settlements and cities, or buy Development Cards. Do these in any order, as often as you like.',
          ],
        },
        { type: 'p', text: 'At any point in your turn (even before rolling) you may play at most 1 Development Card, but not one you bought this turn. When you are done, hand the dice to the player on your left; it is now their turn.' },
      ],
    },
    {
      id: 'production',
      title: 'Resource Production',
      pages: [6, 7],
      blocks: [
        { type: 'p', text: 'Roll both dice together and add them up.' },
        { type: 'p', text: 'Any number except 7: Every hex with that number token produces, and every player at the table can gain from it. Each settlement on a corner of that hex earns 1 resource card and each city 2; take them from the card tray and keep them hidden in your hand. If you have several buildings around the same hex, you collect for each one.' },
        { type: 'p', text: 'If the card tray does not have enough of a resource for everyone who should get it, nobody gets that resource in this production.' },
        { type: 'example', title: 'Example', text: 'The dice show 4: Orange has 2 settlements touching the 4 Forest and takes 2 Lumber; Red has one settlement there and takes 1 Lumber. On an 8, only Red would take 1 Grain. If Red’s settlement were a city, Red would take 2 cards in either case.', image: 'ex_production' },
        { type: 'p', text: 'A 7: Nobody produces. Instead, in order:' },
        { type: 'p', text: 'Hand limit: Everyone counts their resource cards. Anyone holding more than 7 chooses half of them and returns them to the card tray, rounding down (with 9 cards you return 4).' },
        { type: 'image', key: 'ex_hand_limit', caption: 'More than 7 cards: return half' },
        { type: 'p', text: 'Robber: The player who rolled must move the Robber to another terrain hex, where it covers the number token. Then they take 1 random resource card from the hand of a player who has a settlement or city touching that hex.' },
        { type: 'example', title: 'Example', text: 'Blue rolled a 7 and put the Robber on a Forest. An orange settlement and a red city touch that Forest. Blue chooses one of the two and takes 1 card from that player’s hand.', image: 'ex_robber' },
        { type: 'p', text: 'Note: If the number under the Robber is rolled, that hex produces nothing; the owners of settlements and cities touching it get none of that resource.' },
        { type: 'p', text: 'After resources are handed out, or the Robber has moved, the player who rolled continues with the trade and build phase.' },
      ],
    },
    {
      id: 'trade',
      title: 'Trade',
      pages: [7, 8],
      blocks: [
        { type: 'p', text: 'In the trade and build phase you trade and build in any order, as often as you like, and end your turn when you want to do nothing more. On your turn you may trade your resource cards as much as you like. There are three kinds of trade:' },
        { type: 'p', text: 'With other players: Say what you need and what you can give for it; the others may make their own offers. You swap cards with the player you agree with.' },
        { type: 'p', text: 'Note: The other players may only trade with the player whose turn it is, never among themselves.' },
        { type: 'example', title: 'Example', text: 'It is Blue’s turn and Blue wants 1 Grain. Orange offers 1 Grain for 1 Wool. Blue accepts and they swap the cards.', image: 'ex_trade_players' },
        { type: 'p', text: 'With the bank (4:1): Put 4 resource cards of the same type into the card tray and take any 1 resource you want from it.' },
        { type: 'image', key: 'ex_bank_trade', caption: '4 Lumber → 1 Ore' },
        { type: 'p', text: 'With a harbor: If you have a settlement or city touching a harbor, you trade with the bank at a better rate.' },
        { type: 'p', text: '3:1 harbor: Give 3 cards of the same type and take any 1 resource (one card cheaper than the bank).' },
        { type: 'image', key: 'ex_harbor_3_1', caption: '3 Lumber → 1 Ore' },
        { type: 'p', text: '2:1 harbor: Give 2 cards of the resource pictured on that harbor and take any 1 resource.' },
        { type: 'image', key: 'ex_harbor_2_1', caption: 'Lumber harbor: 2 Lumber → 1 Ore' },
      ],
    },
    {
      id: 'building',
      title: 'Building',
      pages: [8, 9, 10],
      blocks: [
        { type: 'p', text: 'On your turn you build to increase both your production and your points. Pay the cost into the card tray, then place the piece in a legal spot on the map. You may build as much as you like on your turn.' },
        { type: 'cost', label: 'Road', items: ['res_brick', 'res_lumber'], result: 'piece_road' },
        { type: 'p', text: 'Roads are built only on edges. An edge is the line between two hexes, or between a hex and the coast; each edge holds at most 1 road. Edges start and end at intersections, the corners where hexes meet (inside the island an intersection touches 3 hexes, on the coast 2).' },
        { type: 'image', key: 'ex_edge_intersection', caption: 'Edge and intersection' },
        { type: 'p', text: 'A new road must connect to one of your roads, or to an intersection with your own settlement or city. If another player’s settlement or city sits on an intersection, your road on the far side of it does not count as connected.' },
        { type: 'example', title: 'Example', text: 'Blue may build a road on the edges marked in green, but not on the edges marked with a cross.', image: 'ex_road_placement' },
        { type: 'cost', label: 'Settlement', items: ['res_brick', 'res_lumber', 'res_wool', 'res_grain'], result: 'piece_settlement' },
        { type: 'p', text: 'A settlement can only go on an intersection your own road reaches, and it must follow the distance rule.' },
        { type: 'p', text: 'Distance rule: None of the three intersections next to the one you build on may hold a settlement or city, even one of your own.' },
        { type: 'example', title: 'Example', text: 'Red may build a settlement only on the intersection marked in green; the crossed intersections are blocked by the distance rule.', image: 'ex_distance_rule' },
        { type: 'p', text: 'Every settlement you own produces resources; it is no different from your starting settlements. A settlement is worth 1 Victory Point.' },
        { type: 'cost', label: 'City', items: ['res_grain', 'res_grain', 'res_ore', 'res_ore', 'res_ore'], result: 'piece_city' },
        { type: 'p', text: 'A city can only be built by upgrading one of your settlements: take the settlement off and put a city in its place. The settlement goes back to your supply and can be built again later.' },
        { type: 'p', text: 'A city produces twice as much as a settlement: when a hex it touches is rolled, you take 2 cards. A city is worth 2 Victory Points.' },
        { type: 'image', key: 'ex_city_upgrade', caption: 'The settlement becomes a city and returns to its owner' },
        { type: 'cost', label: 'Development Card', items: ['res_wool', 'res_grain', 'res_ore'], result: 'dev_back' },
        { type: 'p', text: 'In the trade and build phase you may buy Development Cards at any time and as many as you like. Pay the cost and draw the top card face down. You may look at it whenever you like, but keep it hidden from the other players until you play it.' },
      ],
    },
    {
      id: 'dev_cards',
      title: 'Development Cards',
      pages: [10, 11],
      blocks: [
        { type: 'p', text: 'Each Development Card is used once. You cannot play a card on the turn you bought it, and you play at most 1 Development Card per turn (Victory Point cards do not count toward this limit). There are five kinds.' },
        { type: 'image', key: 'dev_knight', caption: 'Knight' },
        { type: 'p', text: 'Knight [Şövalye] (14 cards): Move the Robber to another hex and, as on a 7, take 1 random resource card from a player touching that hex. Played Knights stay face up in front of you (they count toward Largest Army).' },
        { type: 'p', text: 'Monopoly, Road Building and Invention (2 cards each): Follow the instruction on the card, then put it face up in front of you.' },
        {
          type: 'list',
          items: [
            'Monopoly [Monopol]: Name a resource type; every other player gives you all cards of that type from their hand.',
            'Road Building [Yol Yapımı]: Build 2 roads for free.',
            'Invention [İcat]: Take any 2 resource cards of your choice from the card tray.',
          ],
        },
        { type: 'image', key: 'dev_monopoly', caption: 'Monopoly' },
        { type: 'image', key: 'dev_road_building', caption: 'Road Building' },
        { type: 'image', key: 'dev_invention', caption: 'Invention' },
        { type: 'p', text: 'Victory Point [Zafer Puanı] (5 cards): Each is worth 1 point and stays hidden during the game. You reveal them only on your own turn, once your total reaches 10 or more. You may reveal several in one turn, even on the turn you bought them.' },
        { type: 'image', key: 'dev_vp', caption: 'Victory Point card' },
      ],
    },
    {
      id: 'special',
      title: 'Longest Road and Largest Army',
      pages: [9, 11],
      blocks: [
        { type: 'image', key: 'special_longest_road', caption: 'Longest Road' },
        { type: 'p', text: 'Longest Road [En Uzun Yol] (2 points): The first player to build an unbroken line of at least 5 connected roads takes this card. The line must not be cut by another player’s settlement or city, and side branches off the main line do not count. As soon as someone else builds a longer road, the card passes to them immediately.' },
        { type: 'example', title: 'Example', text: 'Red has an unbroken line of 6 roads, not counting side branches, and takes the card. Orange has 7 roads, but a red settlement splits them into lines of 3 and 4, so Orange’s longest road counts as 4.', image: 'ex_longest_road' },
        { type: 'image', key: 'special_largest_army', caption: 'Largest Army' },
        { type: 'p', text: 'Largest Army [En Güçlü Ordu] (2 points): The first player with 3 face-up Knight cards in front of them takes this card. As soon as another player has more face-up Knights than the holder, the card passes to them.' },
      ],
    },
    {
      id: 'end',
      title: 'End of the Game',
      pages: [11],
      blocks: [
        { type: 'p', text: 'The moment you have 10 or more Victory Points on your own turn, the game ends and you win.' },
        { type: 'p', text: 'Points: settlement 1, city 2, Victory Point card 1, Longest Road 2, Largest Army 2.' },
        { type: 'example', title: 'Example', text: 'Blue reaches 10 points and wins: 2 cities (4), 3 settlements (3), Longest Road (2) and 1 Victory Point card (1). Red ends on 8 with 1 city, 4 settlements and Largest Army; Orange on 8 with 2 cities and 4 settlements; White on 6 with 1 city, 3 settlements and 1 Victory Point card.', image: 'ex_final_board' },
        { type: 'image', key: 'ex_final_scores', caption: 'Example score table' },
      ],
    },
    {
      id: 'advanced_setup',
      title: 'Setup for Experienced Players',
      pages: [12],
      blocks: [
        { type: 'p', text: 'To play every game on a different map:' },
        {
          type: 'list',
          items: [
            '1. Join the frame pieces in random order.',
            '2. Shuffle the terrain hexes face down and place them at random, then turn them face up.',
            '3. Turn the number tokens over and sort them alphabetically by the letters on their backs. Starting at a random corner, lay them from the outside in, counterclockwise, skipping the Desert. When done, flip them face up.',
            '4. Put the Robber on the Desert.',
          ],
        },
        { type: 'image', key: 'ex_token_order', caption: 'Order for placing the number tokens' },
        { type: 'p', text: 'Placement phase: With this setup you choose where your starting pieces go. Roll the dice to find the first player.' },
        { type: 'p', text: 'Round 1: Clockwise, everyone places 1 settlement on any intersection and 1 road next to it. The distance rule (page 9) applies here too.' },
        { type: 'p', text: 'Round 2: The player who placed the last settlement starts; this time, going counterclockwise, everyone places their second settlement and a road next to it. The order is 1-2-3-4-4-3-2-1.' },
        { type: 'p', text: 'Starting resources: Everyone takes 1 resource card for every hex touching their second settlement.' },
        { type: 'p', text: 'Note: The first player places both the first and the last settlement. After placement, that player starts the game by rolling the dice; play then continues as on page 6.' },
      ],
    },
  ],
};
