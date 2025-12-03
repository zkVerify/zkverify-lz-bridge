import { ApiPromise, HttpProvider } from "@polkadot/api";
import {
  EthereumXcmTransactionArgs,
  scaleEncodeEthereumXcmTransact,
} from "../src/ethereumXcmTransact";
import { vFlow } from "../src/chainConfig";

let provider: HttpProvider;
let api: ApiPromise;

beforeAll(async () => {
  const endpoint = "https://vflow-volta-rpc.zkverify.io";
  provider = new HttpProvider(endpoint);
  api = await ApiPromise.create({ provider, noInitWarn: true });
});

afterAll(async () => {
  await api.disconnect();
  await provider.disconnect();
});

describe("scaleEncodeEthereumXcmTransact", () => {
  let input: EthereumXcmTransactionArgs;

  beforeEach(() => {
    input = {
      contractAddress: "0x00112233445566778899aabbccddeeff00112233",
      calldata: "0xabcdabcd",
      value: 1000000000000000000n,
      gasLimit: 1000000n,
    };
  });

  it("should encode correctly", async () => {
    const calldata = scaleEncodeEthereumXcmTransact(api, vFlow, input);
    const { section, method, args } = api.createType("Call", calldata);

    expect(section).toBe("ethereumXcm");
    expect(method).toBe("transact");
  });
});
