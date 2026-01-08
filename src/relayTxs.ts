import type { ApiPromise } from "@polkadot/api";
import type { Result, U128 } from "@polkadot/types-codec";
import type {
  WeightV2,
  Error as XcmRuntimeApisConversionsError,
  XcmPaymentApiError,
  CallDryRunEffects,
  XcmDryRunApiError,
  VersionedXcm,
  AccountId20,
} from "@polkadot/types/interfaces";
import { decodeAddress } from "@polkadot/util-crypto";
import { scaleEncodeEthereumXcmTransact } from "./ethereumXcmTransact";
import { remoteXcmProgram } from "./remoteXcmProgram";
import { ZkVerifyOFTAdapterContract } from "./contracts";
import { Config } from "./chainConfig";

export interface BatchTxArgs {
  amount: bigint;
  from: string;
  to: `0x${string}`;
}

async function estimateTeleportXcmFee(
  relayApi: ApiPromise,
  parachainApi: ApiPromise,
  config: Config,
  amount: bigint,
  from: string,
  to: `0x${string}`
): Promise<bigint> {
  const teleport = teleportTx(
    relayApi,
    config.relay.xcm.version,
    config.parachain.id,
    {
      amount,
      to,
    }
  );

  const dryRunTeleportResult: Result<CallDryRunEffects, XcmDryRunApiError> =
    await relayApi.call.dryRunApi.dryRunCall(
      { system: { Signed: from } },
      teleport.method,
      config.relay.xcm.number
    );

  return await queryXcmFee(
    parachainApi,
    config.relay.xcm.version,
    dryRunTeleportResult.asOk.forwardedXcms[0][1][0]
  );
}

async function estimateRemoteProgramXcmFee(
  relayApi: ApiPromise,
  parachainApi: ApiPromise,
  config: Config,
  args: { doubleEncodedCalldata: `0x${string}`; refundAddress: `0x${string}` }
): Promise<bigint> {
  const xcmProgram = remoteXcmProgram(relayApi, config.relay.xcm.version, {
    doubleEncodedCalldata: args.doubleEncodedCalldata,
    refundAddress: args.refundAddress,
    xcmExecutionFeeEstimate: 334_106_750_000_000_000n,
  });

  return await queryXcmFee(parachainApi, config.relay.xcm.version, xcmProgram);
}

export async function teleportAndBridgeTx(
  relayApi: ApiPromise,
  parachainApi: ApiPromise,
  config: Config,
  oftContract: ZkVerifyOFTAdapterContract,
  data: BatchTxArgs
) {
  const { amount, from, to } = data;
  const dstEid = config.base.eid;

  const derivedAccount = await computeDerivedAccount(
    parachainApi,
    config.relay.xcm.version,
    decodeAddress(from)
  );

  const lzFee = await oftContract.quoteSend({
    dstEid,
    amount,
    to,
  });

  const lzSendGasEstimate = await oftContract.estimateGasOftSend({
    dstEid,
    amount,
    to,
    fee: lzFee,
    refundAddress: derivedAccount,
  });

  const lzSendCalldata = oftContract.abiEncodeOftSend({
    dstEid,
    amount,
    fee: lzFee,
    to,
    refundAddress: derivedAccount,
  });

  const xcmTransactCalldata = scaleEncodeEthereumXcmTransact(
    parachainApi,
    config.parachain.xcm.version,
    {
      contractAddress: config.parachain.evm.oftAddress,
      calldata: lzSendCalldata,
      value: amount + lzFee,
      gasLimit: lzSendGasEstimate,
    }
  );

  const xcmTeleportFee = await estimateTeleportXcmFee(
    relayApi,
    parachainApi,
    config,
    amount + lzFee,
    from,
    derivedAccount
  );

  const xcmProgramFee = await estimateRemoteProgramXcmFee(
    relayApi,
    parachainApi,
    config,
    {
      doubleEncodedCalldata: xcmTransactCalldata,
      refundAddress: derivedAccount,
    }
  );

  const xcmProgram = remoteXcmProgram(relayApi, config.relay.xcm.version, {
    doubleEncodedCalldata: xcmTransactCalldata,
    refundAddress: derivedAccount,
    xcmExecutionFeeEstimate: (xcmProgramFee * 105n) / 100n,
  });

  return relayApi.tx.utility.batchAll([
    teleportTx(relayApi, config.relay.xcm.version, config.parachain.id, {
      amount:
        amount +
        lzFee +
        (xcmProgramFee * 105n) / 100n +
        (xcmTeleportFee * 105n) / 100n,
      to: derivedAccount,
    }),
    sendTx(relayApi, config.relay.xcm.version, config.parachain.id, xcmProgram),
  ]);
}

export interface TeleportTxArgs {
  amount: bigint;
  to: string;
}

export function teleportTx(
  api: ApiPromise,
  xcmVersion: string,
  parachainId: number,
  data: TeleportTxArgs
) {
  const destination = api.createType("XcmVersionedLocation", {
    [xcmVersion]: {
      parents: 0,
      interior: {
        X1: [
          {
            Parachain: parachainId,
          },
        ],
      },
    },
  });
  const beneficiary = api.createType("XcmVersionedLocation", {
    [xcmVersion]: {
      parents: 0,
      interior: {
        X1: [
          {
            AccountKey20: {
              network: null,
              key: data.to,
            },
          },
        ],
      },
    },
  });
  const assets = api.createType("XcmVersionedAssets", {
    [xcmVersion]: [
      {
        id: {
          interior: "Here",
          parents: 0,
        },
        fun: {
          Fungible: data.amount,
        },
      },
    ],
  });
  const feeAssetItem = 0;

  return api.tx.xcmPallet.teleportAssets(
    destination,
    beneficiary,
    assets,
    feeAssetItem
  );
}

export function sendTx(
  api: ApiPromise,
  xcmVersion: string,
  parachainId: number,
  message: VersionedXcm
) {
  const destination = api.createType("XcmVersionedLocation", {
    [xcmVersion]: {
      parents: 0,
      interior: {
        X1: [
          {
            Parachain: parachainId,
          },
        ],
      },
    },
  });

  return api.tx.xcmPallet.send(destination, message);
}

async function queryXcmFee(
  api: ApiPromise,
  xcmVersion: string,
  xcmProgram: any
) {
  const weight: Result<WeightV2, XcmPaymentApiError> =
    await api.call.xcmPaymentApi.queryXcmWeight(xcmProgram);

  const fee: Result<U128, XcmPaymentApiError> =
    await api.call.xcmPaymentApi.queryWeightToAssetFee(weight.asOk, {
      [xcmVersion]: {
        parents: 1,
        interior: "Here",
      },
    });

  return fee.asOk.toBigInt();
}

async function computeDerivedAccount(
  api: ApiPromise,
  xcmVersion: string,
  relayAccountId: Uint8Array
): Promise<`0x${string}`> {
  const result: Result<AccountId20, XcmRuntimeApisConversionsError> =
    await api.call.locationToAccountApi.convertLocation({
      [xcmVersion]: {
        parents: 1,
        interior: {
          X1: [
            {
              AccountId32: {
                network: null,
                id: relayAccountId,
              },
            },
          ],
        },
      },
    });
  return result.asOk.toHex();
}
