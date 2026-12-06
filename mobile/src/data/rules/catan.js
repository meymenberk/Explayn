// Catan base game (3–4 players), summarised in our own words. Not the official rulebook text.
// Kept short on purpose: Pollinations caps the whole prompt at 16,000 characters.
export default `CATAN BASE GAME: RULES SUMMARY

GOAL
Be the first player to reach 10 victory points (VP) on your own turn.

COMPONENTS
19 land hexes: 4 forest (lumber), 4 pasture (wool), 4 fields (grain), 3 hills (brick), 3 mountains (ore), 1 desert (no resource). Number tokens 2–12 (no 7) go on every land hex except the desert. The sea frame has 9 harbors. Each player has 5 settlements, 4 cities, 15 roads. Also: resource cards, 25 development cards, the robber, 2 dice, and the Longest Road and Largest Army cards (2 VP each).

SETUP
1. Build the island: shuffle the land hexes inside the frame; place number tokens (beginners use the suggested layout; tokens 6 and 8 must not be next to each other). The robber starts on the desert.
2. Round 1: in turn order, each player places 1 settlement and 1 road touching it.
3. Round 2: in reverse order (last player first), each player places a second settlement and road. Each player takes 1 resource card for every land hex next to their second settlement.
4. Distance rule (always): a settlement or city may never be on an intersection next to another one (at least two road segments apart), whoever owns it.
5. Highest roll starts. Play goes clockwise.

TURN ORDER
1. Roll both dice for production (you may play one development card before rolling).
2. Trade: with other players and/or with the bank/harbors.
3. Build: roads, settlements, cities, development cards.
The basic rules do trading before building; many groups allow mixing the two freely. You may play at most one development card per turn, at any time during your turn, but not one bought this turn (exception: a Victory Point card can be revealed the moment you win).

PRODUCTION
Every hex whose number matches the dice roll produces: each settlement next to it gets 1 card of that resource, each city gets 2. The hex with the robber produces nothing. If the bank does not have enough of a resource for everyone owed it, nobody gets that resource this roll (unless only one player is owed it: they get what is left).

ROLLING A 7 (THE ROBBER)
1. Nobody produces.
2. Every player with more than 7 resource cards discards half, rounded down.
3. The roller must move the robber to a different land hex (the desert is allowed).
4. The roller steals 1 random resource card from one player who has a settlement or city next to that hex (if any).

TRADING
- Domestic: on your turn, trade resources with any player on any terms you agree. Other players may not trade with each other, only with you. No giving cards away for free.
- Maritime (bank): 4 identical resources for 1 of your choice, any time on your turn.
- Harbors: if you have a settlement/city on a harbor: generic 3:1 (3 identical for 1), or a special 2:1 harbor (2 of that harbor's resource for 1 of any).

BUILDING COSTS
- Road: 1 brick + 1 lumber. Must connect to your own road, settlement or city.
- Settlement (1 VP): 1 brick + 1 lumber + 1 wool + 1 grain. Must touch one of your roads and follow the distance rule.
- City (2 VP): 3 ore + 2 grain. Upgrades one of your settlements (the settlement piece returns to your supply).
- Development card: 1 ore + 1 wool + 1 grain. Draw from the top of the deck.
If you run out of a piece, you cannot build more of it (cities free up settlements).

DEVELOPMENT CARDS (25)
- Knight (14): move the robber and steal as on a 7 (no discarding). Played knights stay face up.
- Progress (6): Road Building (2): build 2 free roads. Year of Plenty (2): take any 2 resources from the bank. Monopoly (2): name a resource; every other player gives you all of theirs.
- Victory Point (5): 1 VP each, kept hidden until you win (or the game ends).

LONGEST ROAD (2 VP)
The first player with an unbroken road of at least 5 segments (branches do not count, only the single longest path) takes the card. Another player takes it only by building a strictly longer road. An opponent's settlement/city built on your road breaks it. If a break leaves a tie, or nobody has 5+, special rules apply: if the holder is no longer longest, the card goes to the single longest player; if several tie for longest or nobody has 5, the card is set aside.

LARGEST ARMY (2 VP)
The first player to have played 3 knights takes the card. Another player takes it only by having played strictly more knights than the holder.

WINNING
The game ends as soon as a player has 10 or more VP during their own turn. Points: settlement 1, city 2, Longest Road 2, Largest Army 2, each VP card 1. You cannot win on another player's turn: you must reach 10 on your turn.
`;
