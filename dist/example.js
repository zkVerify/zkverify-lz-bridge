import { parseUnits, http, createWalletClient } from "viem";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { privateKeyToAccount } from "viem/accounts";
import { Client, testnetConfig } from "./index";
import { decodeAddress } from "@polkadot/util-crypto";
const config = testnetConfig();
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
        .option("privateKey", {
        alias: "p",
        description: "The sender's private key. For security, it is recommended to use the PRIVATE_KEY environment variable instead.",
        type: "string",
    })
        .check((argv) => {
        try {
            decodeAddress(argv.to, false, config.relay.ss58Prefix);
        }
        catch (err) {
            throw new Error(`Invalid "to" address provided: ${err}`);
        }
        if (isNaN(parseFloat(argv.amount)) || parseFloat(argv.amount) <= 0) {
            throw new Error('Invalid "amount" provided. It must be a positive number.');
        }
        return true;
    })
        .alias("help", "h")
        .usage("Usage: $0 --to <address> --amount <number> [--privateKey <key>]")
        .help().argv;
    const to = argv.to;
    const amountStr = argv.amount;
    // Prefer the environment variable for security, but allow the flag as an override.
    const privateKey = process.env.PRIVATE_KEY || argv.privateKey;
    if (!privateKey) {
        console.error("\nError: Private key not provided.");
        console.error("Please use the --privateKey <key> option or set the PRIVATE_KEY environment variable.");
        console.error("For example: PRIVATE_KEY='0x...' ts-node scripts/example.ts ...");
        process.exit(1);
    }
    const amount = parseUnits(amountStr, 18);
    console.log("Initializing bridge client with testnet configuration...");
    const client = await Client.create(config, http());
    const account = privateKeyToAccount(privateKey);
    const viemClient = createWalletClient({
        account,
        chain: config.base.chain,
        transport: http(),
    });
    console.log(`\nBridging ${amountStr} tokens to address: ${to}`);
    console.log(`Using sender address: ${account.address}`);
    try {
        console.log("\nSending and signing transaction...");
        const tx = await client.bridgeToZkVerifyTx({ amount, to }, account);
        const txHash = await viemClient.sendTransaction(tx);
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
