import { getAddress } from "viem";
export function scaleEncodeEthereumXcmTransact(api, xcmVersion, { contractAddress, calldata, value, gasLimit }) {
    const xcmTransaction = api.createType("XcmPrimitivesEthereumXcmEthereumXcmTransaction", {
        [xcmVersion]: {
            gasLimit: gasLimit,
            action: {
                Call: getAddress(contractAddress),
            },
            value: value,
            input: calldata,
            accessList: null,
        },
    });
    const tx = api.tx.ethereumXcm.transact(xcmTransaction);
    return tx.method.toHex();
}
