import { decodeAddress } from "@polkadot/util-crypto";
import { bytesToHex, parseAbiParameters, encodeAbiParameters, } from "viem";
export async function bridgeToZkVerifyTx(config, oftContract, data, account) {
    const { amount, to, maxXcmFee } = data;
    const accountId32 = bytesToHex(decodeAddress(to));
    const composeMsg = encodeAbiParameters(parseAbiParameters("bytes32 receiver, uint256 deliveryFeeLimit"), [accountId32, maxXcmFee]);
    const lzFee = await oftContract.quoteSend({
        dstEid: config.parachain.evm.eid,
        amount,
        to: config.parachain.evm.composerAddress,
        composeMsg,
    });
    return oftContract.sendTx({
        dstEid: config.parachain.evm.eid,
        amount,
        to: config.parachain.evm.composerAddress,
        fee: lzFee,
        composeMsg,
        refundAddress: account.address,
    }, account);
}
