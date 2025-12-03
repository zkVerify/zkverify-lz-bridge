import { ApiPromise } from "@polkadot/api";
export interface EthereumXcmTransactionArgs {
    contractAddress: `0x${string}`;
    calldata: `0x${string}`;
    value: bigint;
    gasLimit: bigint;
}
export declare function scaleEncodeEthereumXcmTransact(api: ApiPromise, xcmVersion: string, { contractAddress, calldata, value, gasLimit }: EthereumXcmTransactionArgs): `0x${string}`;
