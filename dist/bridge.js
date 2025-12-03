import { Keyring } from "@polkadot/api";
import { parseUnits, getAddress, http } from "viem";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { Client, testnetConfig } from "./index";
async function main() {
    const argv = await yargs(hideBin(process.argv))
        .option("to", {
        alias: "t",
        description: "The recipient address on the destination chain.",
        type: "string",
        demandOption: true,
    })
        .option("amount", {
        alias: "a",
        description: 'The amount to bridge, in the token\'s base unit (e.g., "1.5" for 1.5 tokens).',
        type: "string",
        demandOption: true,
    })
        .option("mnemonic", {
        alias: "m",
        description: "The sender's 12- or 24-word mnemonic phrase. For security, it is recommended to use the MNEMONIC environment variable instead.",
        type: "string",
    })
        .check((argv) => {
        if (!/^0x[a-fA-F0-9]{40}$/.test(argv.to)) {
            throw new Error('Invalid "to" address provided. It must be a 40-character hex string starting with 0x.');
        }
        if (isNaN(parseFloat(argv.amount)) || parseFloat(argv.amount) <= 0) {
            throw new Error('Invalid "amount" provided. It must be a positive number.');
        }
        return true;
    })
        .alias("help", "h")
        .usage("Usage: $0 --to <address> --amount <number> [--mnemonic <phrase>]")
        .help().argv;
    const to = getAddress(argv.to);
    const amountStr = argv.amount;
    // Prefer the environment variable for security, but allow the flag as an override.
    const mnemonic = process.env.MNEMONIC || argv.mnemonic;
    if (!mnemonic) {
        console.error("\nError: Mnemonic phrase not provided.");
        console.error("Please use the --mnemonic <phrase> option or set the MNEMONIC environment variable.");
        console.error("For example: MNEMONIC='your twelve word phrase...' ts-node scripts/bridge.ts ...");
        process.exit(1);
    }
    const amount = parseUnits(amountStr, 18);
    console.log("Initializing bridge client with testnet configuration...");
    const config = testnetConfig();
    const client = await Client.create(config, http());
    const keyring = new Keyring({ type: "sr25519" });
    const sender = keyring.addFromUri(mnemonic);
    console.log(`\nBridging ${amountStr} tokens to address: ${to}`);
    console.log(`Using sender address: ${sender.address}`);
    try {
        const tx = await client.bridgeToBaseTx({
            amount: amount,
            from: sender.address,
            to: to,
        });
        console.log("\nSending and signing transaction...");
        const txHash = await tx.signAndSend(sender);
        console.log("Transaction sent.");
        console.log(`You can track message delivery through Layer Zero here: https://testnet.layerzeroscan.com/tx/${txHash}`);
    }
    catch (error) {
        console.error("\nAn error occurred during the bridge operation:", error);
        process.exit(1);
    }
    finally {
        console.log("Disconnecting client...");
        await client.disconnect();
    }
}
main().catch((error) => {
    // Yargs handles its own error logging for parsing/validation failures.
    // We log other unexpected errors.
    if (!error.name.includes("YError")) {
        console.error("\nA critical error occurred:", error.message || error);
    }
    process.exit(1);
});
