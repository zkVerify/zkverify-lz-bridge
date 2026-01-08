import type { ApiPromise } from "@polkadot/api";
import type { VersionedXcm } from "@polkadot/types/interfaces";

export interface RemoteXcmProgramArgs {
  xcmExecutionFeeEstimate: bigint;
  doubleEncodedCalldata: `0x${string}`;
  refundAddress: `0x${string}`;
}

export function remoteXcmProgram(
  api: ApiPromise,
  xcmVersion: string,
  {
    xcmExecutionFeeEstimate,
    doubleEncodedCalldata,
    refundAddress,
  }: RemoteXcmProgramArgs
): VersionedXcm {
  return api.createType("XcmVersionedXcm", {
    [xcmVersion]: [
      {
        WithdrawAsset: [
          {
            id: {
              parents: 1,
              interior: "Here",
            },
            fun: {
              Fungible: xcmExecutionFeeEstimate,
            },
          },
        ],
      },
      {
        BuyExecution: {
          fees: {
            id: {
              parents: 1,
              interior: "Here",
            },
            fun: {
              Fungible: xcmExecutionFeeEstimate,
            },
          },
          weightLimit: "Unlimited",
        },
      },
      {
        Transact: {
          originKind: "SovereignAccount",
          fallbackMaxWeight: null,
          call: {
            encoded: doubleEncodedCalldata,
          },
        },
      },
      {
        RefundSurplus: null,
      },
      {
        DepositAsset: {
          assets: {
            Wild: {
              AllCounted: 1,
            },
          },
          beneficiary: {
            parents: 0,
            interior: {
              X1: [
                {
                  AccountKey20: {
                    network: null,
                    key: refundAddress,
                  },
                },
              ],
            },
          },
        },
      },
    ],
  });
}
