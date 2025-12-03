import { ApiPromise, HttpProvider } from "@polkadot/api";
import {
  RemoteXcmProgramArgs,
  remoteXcmProgram,
} from "../src/remoteXcmProgram";
import { zkVerify } from "../src/chainConfig";

let provider: HttpProvider;
let api: ApiPromise;

beforeAll(async () => {
  const endpoint = "https://zkverify-volta-rpc.zkverify.io";
  provider = new HttpProvider(endpoint);
  api = await ApiPromise.create({ provider, noInitWarn: true });
});

afterAll(async () => {
  await api.disconnect();
  await provider.disconnect();
});

describe("scaleEncodeEthereumXcmTransact", () => {
  let input: RemoteXcmProgramArgs;

  beforeEach(() => {
    input = {
      xcmFee: 1000000000000000000n,
      doubleEncodedCalldata: "0xcafebabe",
      refundAddress:
        "0x00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff",
    };
  });

  it("should encode correctly", async () => {
    const xcmProgram = remoteXcmProgram(api, zkVerify, input);
    api.createType("XcmVersionedXcm", xcmProgram);
  });
});
