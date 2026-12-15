# Solana Mainnet Readiness Gate

**Status: BLOCKED — frontend prototype only.**

The app currently uses browser localStorage for progression, energy, demo ZOON balances, summon results and a simulated treasury. Phantom connection reads the connected public key; it is not a signed on-chain login. No Solana program, SPL mint, treasury, NFT minting or marketplace escrow is present.

## Required before Mainnet
- Product decisions: token supply, decimals, mint/freeze authority policy, treasury custody, reward economics, anti-bot and abuse rules.
- On-chain program: Anchor instructions and account constraints for trainer registration, monster ownership, battle verification and rewards.
- Wallet: Wallet Standard integration, signed messages/transactions and clear transaction previews.
- Assets: approved monster art, evolution art, enemy art, metadata and permanent hosting.
- Tests: local validator and Devnet integration tests, adversarial testing, independent security review.
- Operations: secure signer custody, environment-specific IDs/RPC, monitoring, incident response and rollback/recovery plan.
- Release: explicit Devnet acceptance and separate human approval before Mainnet deployment.

Never commit seed phrases, private keys or production signer material. Do not present DEMO ZOON as a real token or accept real funds in this build.
