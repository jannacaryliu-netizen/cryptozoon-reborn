# CryptoZoon Reborn — Public Pre-Launch Preview

This build is a public, view-only preview. Phantom connection reads the public wallet address only; it is not a secure login or authentication session. Battles, progression changes, evolution, summoning, token rewards, deposits, withdrawals, token transfers and NFT minting are disabled. No ZOON token or mainnet contract is configured.

The site must not be described as Mainnet or as a live token game until the official token mint, on-chain programs, backend authentication, transaction flows, security review and release process are complete.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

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


## Version 0.10.0 — animated monster roster and combat
- Added looping idle motion and elemental glow treatments to all six hero monsters.
- Kept the supplied animated Flameling GIF and added evolution-stage visual effects for every hero.
- Added animated enemy idle motion for all five adventure maps.
- Added hero lunge, enemy strike, hero hit reaction and enemy defeat combat animations.
- Added evolution-stage styling to roster and battle artwork.
- These are front-end presentation effects; monster progression and battle rewards are still local prototype state.

## Mainnet deployment status — NOT READY
This source package is still a browser prototype. The visible Phantom connection only reads a public key and credits a locally stored DEMO ZOON balance. It does not create or verify a trainer account on-chain, transfer tokens, mint NFTs, or settle battles.

Do not change the UI network label to mainnet or accept real funds until all of the following are implemented and independently tested:
1. Confirm token name, ticker, decimals, fixed supply, mint authority and freeze authority policy; create and verify the SPL token mint.
2. Specify the Solana program architecture and audited instruction rules for trainer accounts, monster ownership, battle outcomes, rewards and anti-cheat validation.
3. Build and test the Anchor program on local validator and Devnet, including failure cases and account constraints.
4. Add Wallet Standard-compatible wallet connection and transaction signing; never request or store seed phrases or private keys.
5. Replace local DEMO ZOON and browser-only progression with authoritative on-chain state or a documented, verifiable backend model.
6. Define NFT metadata, storage permanence, collection verification and marketplace escrow before enabling those features.
7. Add environment-separated program IDs, RPC configuration and deployment scripts; keep deployer keys outside the repository in a secure signer.
8. Run security review, economic/tokenomics review, Devnet acceptance tests, monitoring and recovery procedures before a separately approved Mainnet deployment.

No private keys, RPC secrets, program IDs, mint addresses, treasury addresses, tokenomics decisions or audited smart contracts were included in the uploaded archive. Mainnet deployment cannot safely be completed from this front-end ZIP alone.
