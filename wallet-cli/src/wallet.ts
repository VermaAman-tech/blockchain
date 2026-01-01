import { Wallet } from "ethers";
import fs from "fs/promises";

export async function generateMnemonic() {
  const w = Wallet.createRandom();
  return { mnemonic: w.mnemonic.phrase, address: w.address, privateKey: w.privateKey };
}

export function fromMnemonic(mnemonic: string) {
  const w = Wallet.fromPhrase(mnemonic);
  return { address: w.address, privateKey: w.privateKey };
}

export async function saveToFile(filename: string, data: object) {
  await fs.writeFile(filename, JSON.stringify(data, null, 2), { encoding: "utf-8" });
}
