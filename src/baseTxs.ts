import { decodeAddress } from "@polkadot/util-crypto";
import { Config } from "./chainConfig";
import { ZkVerifyTokenContract } from "./contracts";
import {
  bytesToHex,
  parseAbiParameters,
  encodeAbiParameters,
  Account,
} from "viem";

export interface TeleportToZkVerifyTxArgs {
  amount: bigint;
  to: string;
  maxXcmFee: bigint;
}

export async function bridgeToZkVerifyTx(
  config: Config,
  oftContract: ZkVerifyTokenContract,
  data: TeleportToZkVerifyTxArgs,
  account: Account
) {
  const { amount, to, maxXcmFee } = data;
  const accountId32 = bytesToHex(decodeAddress(to));
  const composeMsg = encodeAbiParameters(
    parseAbiParameters("bytes32 receiver, uint256 deliveryFeeLimit"),
    [accountId32, maxXcmFee]
  );

  const lzFee = await oftContract.quoteSend({
    dstEid: config.parachain.evm.eid,
    amount,
    to: config.parachain.evm.composerAddress,
    composeMsg,
  });

  return oftContract.sendTx(
    {
      dstEid: config.parachain.evm.eid,
      amount,
      to: config.parachain.evm.composerAddress,
      fee: lzFee,
      composeMsg,
      refundAddress: account.address,
    },
    account
  );
}
