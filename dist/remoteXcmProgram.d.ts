import type { ApiPromise } from "@polkadot/api";
import type { VersionedXcm } from "@polkadot/types/interfaces";
export interface RemoteXcmProgramArgs {
    xcmExecutionFeeEstimate: bigint;
    doubleEncodedCalldata: `0x${string}`;
    refundAddress: `0x${string}`;
}
export declare function remoteXcmProgram(api: ApiPromise, xcmVersion: string, { xcmExecutionFeeEstimate, doubleEncodedCalldata, refundAddress, }: RemoteXcmProgramArgs): VersionedXcm;
