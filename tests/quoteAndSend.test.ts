import { abiEncodeQuoteAndSend, QuoteAndSendArgs } from "../src/quoteAndSend";
import { decodeFunctionData, bytesToHex, isAddressEqual } from "viem";
import { addressToBytes32 } from "@layerzerolabs/lz-v2-utilities";
import { oftAbi } from "../src/oftAbi";

describe("abiEncodeQuoteAndSend", () => {
  let input: QuoteAndSendArgs;

  beforeEach(() => {
    input = {
      dstEid: 42,
      amount: 1000000000000000000n,
      maxFee: 1000000000000000n,
      to: "0x00112233445566778899aabbccddeeff00112233",
      refundAddress: "0x33221100ffeeddccbbaa99887766554433221100",
      extraOptions: "0xaa",
      composeMsg: "0xbb",
      oftCmd: "0xcc",
    };
  });

  it("should encode correctly", () => {
    const calldata = abiEncodeQuoteAndSend(input);
    const {
      functionName,
      args: [
        { dstEid, to, amountLD, extraOptions, composeMsg, oftCmd },
        maxFee,
        refundAddress,
      ],
    } = decodeFunctionData({ abi: oftAbi, data: calldata });

    expect(functionName).toBe("quoteAndSend");
    expect(dstEid).toBe(input.dstEid);
    expect(to).toBe(bytesToHex(addressToBytes32(input.to)));
    expect(amountLD).toBe(input.amount);
    expect(extraOptions).toBe(input.extraOptions);
    expect(composeMsg).toBe(input.composeMsg);
    expect(oftCmd).toBe(input.oftCmd);
    expect(maxFee).toBe(input.maxFee);
    expect(isAddressEqual(refundAddress!, input.refundAddress));
  });
});
