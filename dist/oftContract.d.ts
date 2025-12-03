import type { GetContractReturnType, PublicClient } from "viem";
import { zkVerifyNativeOFTAbi } from "./zkVerifyNativeOFTAbi";
export interface SendArgs {
    dstEid: number;
    amount: bigint;
    fee: bigint;
    to: `0x${string}`;
    extraOptions?: `0x${string}`;
    composeMsg?: `0x${string}`;
    oftCmd?: `0x${string}`;
    refundAddress: `0x${string}`;
}
export interface QuoteArgs {
    dstEid: number;
    amount: bigint;
    to: `0x${string}`;
    extraOptions?: `0x${string}`;
    composeMsg?: `0x${string}`;
    oftCmd?: `0x${string}`;
}
export declare class ZkVerifyNativeOftContract {
    address: `0x${string}`;
    client: PublicClient;
    contract: GetContractReturnType<typeof zkVerifyNativeOFTAbi, PublicClient>;
    constructor(address: `0x${string}`, client: PublicClient);
    quoteSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, }: QuoteArgs): Promise<bigint>;
    estimateGasOftSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, fee, refundAddress, }: SendArgs): bigint;
    abiEncodeOftSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, fee, refundAddress, }: SendArgs): `0x${string}`;
}
