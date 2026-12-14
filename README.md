# CryptoZoon Reborn — prototype 0.1.0

An unofficial, classic monster-battler-inspired browser game foundation.

## Included
- Responsive dashboard and navigation
- Three selectable adventure regions
- Turn-based prototype battle loop with HP, energy, wins and ZOON test points
- Starter monster collection screen
- Marketplace and trainer profile placeholder screens
- Phantom browser-wallet detection and connect prompt (public key only)

## Run locally
Requirements: Node.js 20.18+ and npm.

```bash
npm install
npm run dev
```

## Prototype boundaries
- Battles and ZOON points are local session state, NOT on-chain and have no monetary value.
- Wallet connect only reads the public key. No signatures, transfers, token minting or NFT creation occur.
- No ZOON token or mint address has been created. Do not use mainnet funds.

## Next milestones
1. Wallet Standard integration with current Solana wallet packages.
2. Anchor program for trainer profile, energy rules, battle validation and reward accounting.
3. SPL token supply/authority/vesting/anti-bot design.
4. NFT metadata, collection policy and marketplace escrow.
5. Devnet integration tests and independent security review before mainnet.

Docs: https://solana.com/developers/docs/frontend and https://solana.com/developers/docs/programs/anchor
\n## Version 0.2.0 — Monster roster\n- Six prototype monsters with elements, rarity, HP and attack stats.\n- Monster selection updates the active battle companion.\n- Enemy HP and attack scale by selected region.\n- Rewards remain local prototype data, not on-chain tokens.\n
## Version 0.3.0 — Monster EXP and leveling
- Winning battles grants 30 EXP to the selected monster.
- Every level requires 50 × current level EXP; excess EXP carries over.
- Each level adds +12 HP and +3 ATK.
- Monster progression is saved in browser local storage.
- ZOON points and battle totals remain prototype-only; no blockchain transactions occur.

## v0.4.0 — Monster Evolution
- Added two original evolution forms for each starter monster.
- First evolution unlocks at level 5; final evolution unlocks at level 10.
- Evolution is a manual action in the Monsters roster and permanently boosts HP and ATK.
- Evolution stage is stored alongside existing per-monster level/EXP progress in localStorage.
- Evolution forms use original names and emoji placeholders; replace these with commissioned/original art as the game develops.
- This is still a local prototype: ZOON points are not real tokens and evolution is not an on-chain transaction.


## v0.6.0 — Gacha Summoning
- Added a Mystic Gate summon screen with single and ten-pull buttons.
- Added weighted rarity rates: Common 55%, Uncommon 25%, Rare 12%, Epic 6%, Legendary 2%.
- Ten-pull guarantees at least one Rare or higher.
- Duplicate pulls grant Monster Shards based on rarity.
- Tickets, shard balance, copy counts and recent history persist in browser localStorage.
- Summoning is a local prototype only; no real-money payment, token transfer, NFT mint or blockchain transaction.


## v0.7.0 — Daily Monster Energy & Rarity Rewards
- Each of the six roster monsters has 5 separate daily battle energy.
- Energy is consumed per attack and refreshes automatically on the next local calendar day. Rest restores HP only.
- Victory rewards are based on the monster's current rarity: Common 100, Uncommon 200, Rare 300, Epic 500, Legendary 1,000, Mythic 2,000 local ZOON points.
- Solarion, Emberdrake's final evolution, is Mythic.
- Daily energy is saved in browser localStorage. ZOON remains prototype-only and is not an on-chain token.


## v0.8.0 — Map-based rewards and rarity access
- Added five adventure maps with fixed per-win ZOON rewards: 200, 400, 800, 1,000, and 2,000.
- Removed rarity-based battle rewards.
- Map access is based on current monster rarity: Common/Uncommon through Map 2, Rare through Map 3, Epic through Map 4, and Legendary/Mythic through Map 5.
- Selecting a monster that cannot enter the current map automatically moves the encounter to its highest eligible map.


## v0.9.0 — Demo wallet and paid summon
- Phantom connect acts as local demo sign-up/login; each new wallet receives 1,000,000 DEMO ZOON once.
- Demo balance is stored in this browser per wallet address.
- Summon prices: x1 25,000; x5 125,000; x10 250,000; x20 500,000 DEMO ZOON.
- Summon payments are deducted from the demo balance and counted in a simulated treasury ledger.
- No real ZOON token transfer, blockchain payment, or NFT mint is performed. A real mint address and treasury integration are required later.
