import { encodeFunctionData, bytesToHex, getAddress, getContract } from "viem";
import { addressToBytes32 } from "@layerzerolabs/lz-v2-utilities";
import { zkVerifyOFTAdapterAbi, zkVerifyTokenAbi } from "./abis";
export class ZkVerifyOFTAdapterContract {
    constructor(address, client) {
        this.address = address;
        this.client = client;
        this.contract = getContract({
            address,
            abi: zkVerifyOFTAdapterAbi,
            client,
        });
    }
    quoteSend({ dstEid, amount, to, extraOptions = "0x", composeMsg = "0x", oftCmd = "0x", }) {
        return this.contract.read
            .quoteSend([
            {
                dstEid,
                to: bytesToHex(addressToBytes32(getAddress(to))),
                amountLD: amount,
                minAmountLD: amount,
                extraOptions,
                composeMsg,
                oftCmd,
            },
            false,
        ])
            .then(({ nativeFee, lzTokenFee: _ }) => nativeFee);
    }
    estimateGasOftSend({ dstEid, amount, to, extraOptions = "0x", composeMsg = "0x", oftCmd = "0x", fee, refundAddress, }) {
        return 750000n;
        // return this.contract.estimateGas.send(
        //   [
        //     {
        //       dstEid,
        //       to: bytesToHex(addressToBytes32(getAddress(to))),
        //       amountLD: amount,
        //       minAmountLD: amount,
        //       extraOptions,
        //       composeMsg,
        //       oftCmd,
        //     },
        //     { nativeFee: fee, lzTokenFee: 0n },
        //     getAddress(refundAddress),
        //   ],
        //   { value: amount + fee }
        // );
    }
    abiEncodeOftSend({ dstEid, amount, to, extraOptions = "0x", composeMsg = "0x", oftCmd = "0x", fee, refundAddress, }) {
        return encodeFunctionData({
            abi: zkVerifyOFTAdapterAbi,
            functionName: "send",
            args: [
                {
                    dstEid,
                    to: bytesToHex(addressToBytes32(getAddress(to))),
                    amountLD: amount,
                    minAmountLD: amount,
                    extraOptions,
                    composeMsg,
                    oftCmd,
                },
                { nativeFee: fee, lzTokenFee: 0n },
                getAddress(refundAddress),
            ],
        });
    }
}
export class ZkVerifyTokenContract {
    constructor(address, client) {
        this.address = address;
        this.client = client;
        this.contract = getContract({
            address,
            abi: zkVerifyTokenAbi,
            client,
        });
    }
    quoteSend({ dstEid, amount, to, extraOptions = "0x", composeMsg = "0x", oftCmd = "0x", }) {
        return this.contract.read
            .quoteSend([
            {
                dstEid,
                to: bytesToHex(addressToBytes32(getAddress(to))),
                amountLD: amount,
                minAmountLD: amount,
                extraOptions,
                composeMsg,
                oftCmd,
            },
            false,
        ])
            .then(({ nativeFee, lzTokenFee: _ }) => nativeFee);
    }
    sendTx({ dstEid, amount, to, extraOptions = "0x", composeMsg = "0x", oftCmd = "0x", fee, refundAddress, }, account) {
        const data = encodeFunctionData({
            abi: zkVerifyTokenAbi,
            functionName: "send",
            args: [
                {
                    dstEid,
                    to: bytesToHex(addressToBytes32(getAddress(to))),
                    amountLD: amount,
                    minAmountLD: amount,
                    extraOptions,
                    composeMsg,
                    oftCmd,
                },
                { nativeFee: fee, lzTokenFee: 0n },
                getAddress(refundAddress),
            ],
        });
        return this.client.prepareTransactionRequest({
            account,
            to: this.contract.address,
            data,
            value: fee,
            chain: this.client.chain,
        });
    }
}
