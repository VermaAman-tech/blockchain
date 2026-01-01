#!/usr/bin/env node
import { generateMnemonic, fromMnemonic, saveToFile } from "./wallet";

const [, , cmd, arg] = process.argv;

async function main() {
  if (cmd === "gen") {
    const r = await generateMnemonic();
    console.log("Mnemonic:", r.mnemonic);
    console.log("Address:", r.address);
    console.log("PrivateKey:", r.privateKey);
    await saveToFile("wallet.json", { mnemonic: r.mnemonic, address: r.address });
    console.log("Saved wallet.json");
  } else if (cmd === "from") {
    if (!arg) {
      console.error("Provide mnemonic as single argument");
      process.exit(1);
    }
    const r = fromMnemonic(arg);
    console.log("Address:", r.address);
    console.log("PrivateKey:", r.privateKey);
  } else if (cmd === "help" || !cmd) {
    console.log("Usage:");
    console.log("  npm start -- gen             # generate mnemonic and wallet.json");
    console.log("  npm start -- from \"<mnemonic>\" # derive wallet from mnemonic");
  } else {
    console.log("Unknown command:", cmd);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
