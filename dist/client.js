import { ApiPromise, WsProvider } from "@polkadot/api";
import { teleportAndBridgeTx } from "./relayTxs";
import { bridgeToZkVerifyTx } from "./baseTxs";
import { createPublicClient, http, parseUnits, } from "viem";
import { ZkVerifyOFTAdapterContract, ZkVerifyTokenContract } from "./contracts";
export class Client {
    constructor(config, relayApi, parachainApi, parachainOFTContract, baseOFTContract) {
        this.config = config;
        this.relayApi = relayApi;
        this.parachainApi = parachainApi;
        this.parachainOFTContract = parachainOFTContract;
        this.baseOFTContract = baseOFTContract;
    }
    static async create(config, baseClientTransport) {
        const wsProviderRelay = new WsProvider(config.relay.rpcUrl);
        const relayApi = await ApiPromise.create({
            provider: wsProviderRelay,
            noInitWarn: true,
        });
        const wsProviderParachain = new WsProvider(config.parachain.rpcUrl);
        const parachainApi = await ApiPromise.create({
            provider: wsProviderParachain,
            noInitWarn: true,
        });
        const parachainClient = createPublicClient({
            chain: config.parachain.evm.chain,
            transport: http(),
        });
        const parachainOFTContract = new ZkVerifyOFTAdapterContract(config.parachain.evm.oftAddress, parachainClient);
        const basePublicClient = createPublicClient({
            chain: config.base.chain,
            transport: http(),
        });
        const baseOFTContract = new ZkVerifyTokenContract(config.base.oftAddress, basePublicClient);
        return new Client(config, relayApi, parachainApi, parachainOFTContract, baseOFTContract);
    }
    async disconnect() {
        await this.relayApi.disconnect();
        await this.parachainApi.disconnect();
    }
    async bridgeToBaseTx(data) {
        return teleportAndBridgeTx(this.relayApi, this.parachainApi, this.config, this.parachainOFTContract, data);
    }
    bridgeToZkVerifyTx(data, account) {
        const { amount, to } = data;
        return bridgeToZkVerifyTx(this.config, this.baseOFTContract, {
            amount,
            to,
            maxXcmFee: parseUnits("0.5", 18),
        }, account);
    }
}
