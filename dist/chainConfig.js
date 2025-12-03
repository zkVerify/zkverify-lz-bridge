import { defineChain } from "viem";
import { baseSepolia, base } from "viem/chains";
export function mainnetConfig(rpcUrls = {
    relayWsUrl: "wss://zkverify-rpc.zkverify.io",
    parachainWsUrl: "wss://vflow-rpc.zkverify.io",
    parachainHttpUrl: "https://vflow-rpc.zkverify.io",
}) {
    const { relayWsUrl, parachainWsUrl, parachainHttpUrl } = rpcUrls;
    return {
        relay: {
            rpcUrl: relayWsUrl,
            ss58Prefix: 8741,
            xcm: { version: "V5", number: 5 },
        },
        parachain: {
            rpcUrl: parachainWsUrl,
            id: 1,
            xcm: { version: "V2", number: 2 },
            evm: {
                oftAddress: "0xc01Ee7f10EA4aF4673cFff62710E1D7792aBa8f3",
                composerAddress: "0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF",
                eid: 30386,
                chain: defineChain({
                    id: 1408,
                    name: "VFlow",
                    nativeCurrency: {
                        decimals: 18,
                        name: "zkVerify",
                        symbol: "VFY",
                    },
                    rpcUrls: {
                        default: {
                            http: [parachainHttpUrl],
                            webSocket: [parachainWsUrl],
                        },
                    },
                    blockExplorers: {
                        default: { name: "Explorer", url: "https://vflow.subscan.io" },
                    },
                }),
            },
        },
        base: {
            oftAddress: "0xa749dE6c28262B7ffbc5De27dC845DD7eCD2b358",
            eid: 30184,
            chain: base,
        },
    };
}
export function testnetConfig(rpcUrls = {
    relayWsUrl: "wss://zkverify-volta-rpc.zkverify.io",
    parachainWsUrl: "wss://vflow-volta-rpc.zkverify.io",
    parachainHttpUrl: "https://vflow-volta-rpc.zkverify.io",
}) {
    const { relayWsUrl, parachainWsUrl, parachainHttpUrl } = rpcUrls;
    return {
        relay: {
            rpcUrl: relayWsUrl,
            ss58Prefix: 251,
            xcm: { version: "V5", number: 5 },
        },
        parachain: {
            rpcUrl: parachainWsUrl,
            id: 1,
            xcm: { version: "V2", number: 2 },
            evm: {
                oftAddress: "0xE06766EC8ab10dCD5B906Ad6cAc246ABCfa02c62",
                composerAddress: "0xA87F6785E6B15c7eF0797F119D1045021400797D",
                eid: 40414,
                chain: defineChain({
                    id: 1409,
                    name: "VFlow Volta Testnet",
                    nativeCurrency: {
                        decimals: 18,
                        name: "zkVerify",
                        symbol: "tVFY",
                    },
                    rpcUrls: {
                        default: {
                            http: [parachainHttpUrl],
                            webSocket: [parachainWsUrl],
                        },
                    },
                    blockExplorers: {
                        default: {
                            name: "Explorer",
                            url: "https://vflow-testnet.subscan.io",
                        },
                    },
                }),
            },
        },
        base: {
            oftAddress: "0x5B0Bf3D3f6C7130ff5938D1278dA28aed94F5a48",
            eid: 40245,
            chain: baseSepolia,
        },
    };
}
export function devnetConfig(rpcUrls = {
    relayWsUrl: "ws://127.0.0.1:8855",
    parachainWsUrl: "ws://127.0.0.1:8833",
    parachainHttpUrl: "http://127.0.0.1:8833",
}) {
    const { relayWsUrl, parachainWsUrl, parachainHttpUrl } = rpcUrls;
    return {
        relay: {
            rpcUrl: relayWsUrl,
            ss58Prefix: 251,
            xcm: { version: "V5", number: 5 },
        },
        parachain: {
            rpcUrl: parachainWsUrl,
            id: 1,
            xcm: { version: "V2", number: 2 },
            evm: {
                oftAddress: "0xE06766EC8ab10dCD5B906Ad6cAc246ABCfa02c62",
                composerAddress: "0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF",
                eid: 40414,
                chain: defineChain({
                    id: 1409,
                    name: "VFlow Volta Testnet",
                    nativeCurrency: {
                        decimals: 18,
                        name: "zkVerify",
                        symbol: "tVFY",
                    },
                    rpcUrls: {
                        default: {
                            http: ["https://vflow-volta-rpc.zkverify.io"],
                            webSocket: ["wss://vflow-volta-rpc.zkverify.io"],
                        },
                    },
                }),
            },
        },
        base: {
            oftAddress: "0xa749dE6c28262B7ffbc5De27dC845DD7eCD2b358",
            eid: 40245,
            chain: defineChain({
                id: 1409,
                name: "VFlow Volta Testnet",
                nativeCurrency: {
                    decimals: 18,
                    name: "zkVerify",
                    symbol: "tVFY",
                },
                rpcUrls: {
                    default: {
                        http: [parachainHttpUrl],
                        webSocket: [parachainWsUrl],
                    },
                },
            }),
        },
    };
}
