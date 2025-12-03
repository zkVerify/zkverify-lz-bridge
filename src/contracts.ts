import { encodeFunctionData, bytesToHex, getAddress, getContract } from "viem";
import type {
  Account,
  GetContractReturnType,
  PublicClient,
  WalletClient,
} from "viem";
import { addressToBytes32 } from "@layerzerolabs/lz-v2-utilities";
import { zkVerifyOFTAdapterAbi, zkVerifyTokenAbi } from "./abis";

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

export class ZkVerifyOFTAdapterContract {
  address: `0x${string}`;
  client: PublicClient;
  contract: GetContractReturnType<typeof zkVerifyOFTAdapterAbi, PublicClient>;

  constructor(address: `0x${string}`, client: PublicClient) {
    this.address = address;
    this.client = client;
    this.contract = getContract({
      address,
      abi: zkVerifyOFTAdapterAbi,
      client,
    });
  }

  quoteSend({
    dstEid,
    amount,
    to,
    extraOptions = "0x",
    composeMsg = "0x",
    oftCmd = "0x",
  }: QuoteArgs) {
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

  estimateGasOftSend({
    dstEid,
    amount,
    to,
    extraOptions = "0x",
    composeMsg = "0x",
    oftCmd = "0x",
    fee,
    refundAddress,
  }: SendArgs) {
    return 750_000n;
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

  abiEncodeOftSend({
    dstEid,
    amount,
    to,
    extraOptions = "0x",
    composeMsg = "0x",
    oftCmd = "0x",
    fee,
    refundAddress,
  }: SendArgs) {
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
  address: `0x${string}`;
  client: PublicClient;
  contract: GetContractReturnType<typeof zkVerifyTokenAbi, PublicClient>;

  constructor(address: `0x${string}`, client: PublicClient) {
    this.address = address;
    this.client = client;
    this.contract = getContract({
      address,
      abi: zkVerifyTokenAbi,
      client,
    });
  }

  quoteSend({
    dstEid,
    amount,
    to,
    extraOptions = "0x",
    composeMsg = "0x",
    oftCmd = "0x",
  }: QuoteArgs) {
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

  sendTx(
    {
      dstEid,
      amount,
      to,
      extraOptions = "0x",
      composeMsg = "0x",
      oftCmd = "0x",
      fee,
      refundAddress,
    }: SendArgs,
    account: Account
  ) {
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
