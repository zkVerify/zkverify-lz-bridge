import { Chain } from "viem";
export interface Config {
    relay: {
        rpcUrl: string;
        ss58Prefix: number;
        xcm: {
            version: string;
            number: number;
        };
    };
    parachain: {
        rpcUrl: string;
        id: number;
        xcm: {
            version: string;
            number: number;
        };
        evm: {
            oftAddress: `0x${string}`;
            composerAddress: `0x${string}`;
            eid: number;
            chain: Chain;
        };
    };
    base: {
        oftAddress: `0x${string}`;
        eid: number;
        chain: Chain;
    };
}
export interface RpcUrls {
    relayWsUrl: string;
    parachainWsUrl: string;
    parachainHttpUrl: string;
}
export declare function mainnetConfig(rpcUrls?: RpcUrls): Config;
export declare function testnetConfig(rpcUrls?: RpcUrls): Config;
export declare function devnetConfig(rpcUrls?: RpcUrls): Config;
