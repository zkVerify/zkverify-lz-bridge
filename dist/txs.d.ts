import type { ApiPromise } from "@polkadot/api";
import type { VersionedXcm } from "@polkadot/types/interfaces";
import { ZkVerifyOFTAdapterContract } from "./contracts";
import { Config } from "./chainConfig";
export interface BatchTxArgs {
    dstEid: number;
    amount: bigint;
    from: string;
    to: `0x${string}`;
}
export declare function teleportAndBridgeTx(relayApi: ApiPromise, parachainApi: ApiPromise, config: Config, oftContract: ZkVerifyOFTAdapterContract, data: BatchTxArgs): Promise<import("@polkadot/api-base/types").SubmittableExtrinsic<"promise", import("@polkadot/types/types").ISubmittableResult>>;
export interface TeleportTxArgs {
    amount: bigint;
    to: string;
}
export declare function teleportTx(api: ApiPromise, xcmVersion: string, parachainId: number, data: TeleportTxArgs): import("@polkadot/api-base/types").SubmittableExtrinsic<"promise", import("@polkadot/types/types").ISubmittableResult>;
export declare function sendTx(api: ApiPromise, xcmVersion: string, parachainId: number, message: VersionedXcm): import("@polkadot/api-base/types").SubmittableExtrinsic<"promise", import("@polkadot/types/types").ISubmittableResult>;
