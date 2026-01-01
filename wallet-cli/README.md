# wallet-cli — minimal TypeScript Ethereum wallet CLI

This scaffold provides a minimal TypeScript + Hardhat project and a small CLI to:

- generate a mnemonic and wallet (`gen`)
- derive an address/private key from a mnemonic (`from`)

Quick start (PowerShell):

```powershell
cd "c:/Users/Aman Verma/Downloads/Blockchain/wallet-cli"
npm install
npm run start -- gen
npm run start -- from "<your mnemonic here>"
```

Notes:
- This CLI is for learning and local dev only — never expose real mainnet mnemonics here.
- Next steps: add transaction signing, Hardhat local node, token contract, and airdrop scripts.
