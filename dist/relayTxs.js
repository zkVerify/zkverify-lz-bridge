import { decodeAddress } from "@polkadot/util-crypto";
import { scaleEncodeEthereumXcmTransact } from "./ethereumXcmTransact";
import { remoteXcmProgram } from "./remoteXcmProgram";
async function estimateTeleportXcmFee(relayApi, parachainApi, config, amount, from, to) {
    const teleport = teleportTx(relayApi, config.relay.xcm.version, config.parachain.id, {
        amount,
        to,
    });
    const dryRunTeleportResult = await relayApi.call.dryRunApi.dryRunCall({ system: { Signed: from } }, teleport.method, config.relay.xcm.number);
    return await queryXcmFee(parachainApi, config.relay.xcm.version, dryRunTeleportResult.asOk.forwardedXcms[0][1][0]);
}
async function estimateRemoteProgramXcmFee(relayApi, parachainApi, config, args) {
    const xcmProgram = remoteXcmProgram(relayApi, config.relay.xcm.version, {
        doubleEncodedCalldata: args.doubleEncodedCalldata,
        refundAddress: args.refundAddress,
        xcmExecutionFeeEstimate: 334106750000000000n,
    });
    return await queryXcmFee(parachainApi, config.relay.xcm.version, xcmProgram);
}
export async function teleportAndBridgeTx(relayApi, parachainApi, config, oftContract, data) {
    const { amount, from, to } = data;
    const dstEid = config.base.eid;
    const derivedAccount = await computeDerivedAccount(parachainApi, config.relay.xcm.version, decodeAddress(from));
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
    const xcmTransactCalldata = scaleEncodeEthereumXcmTransact(parachainApi, config.parachain.xcm.version, {
        contractAddress: config.parachain.evm.oftAddress,
        calldata: lzSendCalldata,
        value: amount + lzFee,
        gasLimit: lzSendGasEstimate,
    });
    const xcmTeleportFee = await estimateTeleportXcmFee(relayApi, parachainApi, config, amount + lzFee, from, derivedAccount);
    const xcmProgramFee = await estimateRemoteProgramXcmFee(relayApi, parachainApi, config, {
        doubleEncodedCalldata: xcmTransactCalldata,
        refundAddress: derivedAccount,
    });
    const xcmProgram = remoteXcmProgram(relayApi, config.relay.xcm.version, {
        doubleEncodedCalldata: xcmTransactCalldata,
        refundAddress: derivedAccount,
        xcmExecutionFeeEstimate: (xcmProgramFee * 105n) / 100n,
    });
    return relayApi.tx.utility.batchAll([
        teleportTx(relayApi, config.relay.xcm.version, config.parachain.id, {
            amount: amount +
                lzFee +
                (xcmProgramFee * 105n) / 100n +
                (xcmTeleportFee * 105n) / 100n,
            to: derivedAccount,
        }),
        sendTx(relayApi, config.relay.xcm.version, config.parachain.id, xcmProgram),
    ]);
}
export function teleportTx(api, xcmVersion, parachainId, data) {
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
    return api.tx.xcmPallet.teleportAssets(destination, beneficiary, assets, feeAssetItem);
}
export function sendTx(api, xcmVersion, parachainId, message) {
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
async function queryXcmFee(api, xcmVersion, xcmProgram) {
    const weight = await api.call.xcmPaymentApi.queryXcmWeight(xcmProgram);
    const fee = await api.call.xcmPaymentApi.queryWeightToAssetFee(weight.asOk, {
        [xcmVersion]: {
            parents: 1,
            interior: "Here",
        },
    });
    return fee.asOk.toBigInt();
}
async function computeDerivedAccount(api, xcmVersion, relayAccountId) {
    const result = await api.call.locationToAccountApi.convertLocation({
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
