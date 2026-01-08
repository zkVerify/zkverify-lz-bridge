import { getAddress } from "viem";
import { ApiPromise } from "@polkadot/api";

export interface EthereumXcmTransactionArgs {
  contractAddress: `0x${string}`;
  calldata: `0x${string}`;
  value: bigint;
  gasLimit: bigint;
}

export function scaleEncodeEthereumXcmTransact(
  api: ApiPromise,
  xcmVersion: string,
  { contractAddress, calldata, value, gasLimit }: EthereumXcmTransactionArgs
) {
  const xcmTransaction = api.createType(
    "XcmPrimitivesEthereumXcmEthereumXcmTransaction",
    {
      [xcmVersion]: {
        gasLimit: gasLimit,
        action: {
          Call: getAddress(contractAddress),
        },
        value: value,
        input: calldata,
        accessList: null,
      },
    }
  );

  const tx = api.tx.ethereumXcm.transact(xcmTransaction);
  return tx.method.toHex();
}
