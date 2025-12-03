import { ApiPromise, HttpProvider } from "@polkadot/api";
import { teleportAndThenTx } from "../src/teleportAndThenTx";
import { remoteXcmProgram } from "../src/remoteXcmProgram";
import { zkVerify, vFlow } from "../src/chainConfig";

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

describe("transferAssetsUsingTypeAndThenTx", () => {
  let amount: bigint;
  let xcmOnDest: any;
  beforeEach(() => {
    amount = 1000000000000000000n;
    const doubleEncodedCalldata = "0xcafebabe";
    const refundAddress =
      "0x00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff";
    xcmOnDest = remoteXcmProgram(api, zkVerify, {
      doubleEncodedCalldata,
      refundAddress,
    });
  });

  it("should encode correctly", async () => {
    const out = teleportAndThenTx(api, zkVerify, vFlow, amount, xcmOnDest);
  });
});
