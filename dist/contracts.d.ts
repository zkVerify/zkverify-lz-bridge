import type { Account, GetContractReturnType, PublicClient } from "viem";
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
export declare class ZkVerifyOFTAdapterContract {
    address: `0x${string}`;
    client: PublicClient;
    contract: GetContractReturnType<typeof zkVerifyOFTAdapterAbi, PublicClient>;
    constructor(address: `0x${string}`, client: PublicClient);
    quoteSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, }: QuoteArgs): Promise<bigint>;
    estimateGasOftSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, fee, refundAddress, }: SendArgs): bigint;
    abiEncodeOftSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, fee, refundAddress, }: SendArgs): `0x${string}`;
}
export declare class ZkVerifyTokenContract {
    address: `0x${string}`;
    client: PublicClient;
    contract: GetContractReturnType<typeof zkVerifyTokenAbi, PublicClient>;
    constructor(address: `0x${string}`, client: PublicClient);
    quoteSend({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, }: QuoteArgs): Promise<bigint>;
    sendTx({ dstEid, amount, to, extraOptions, composeMsg, oftCmd, fee, refundAddress, }: SendArgs, account: Account): Promise<{
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "legacy";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip2930";
        blobVersionedHashes: never;
        gasPrice: bigint;
        maxFeePerGas: never;
        maxPriorityFeePerGas: never;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip1559";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: readonly `0x${string}`[] | readonly import("viem").ByteArray[] | undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly import("viem").Hex[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to: `0x${string}` | null;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs: readonly import("viem").Hex[] | readonly import("viem").ByteArray[];
        kzg?: import("viem").Kzg | undefined;
        maxFeePerBlobGas?: bigint | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: readonly import("viem").BlobSidecar<`0x${string}`>[] | undefined;
        authorizationList?: undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip4844";
        blobVersionedHashes: readonly `0x${string}`[];
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain?: undefined | undefined;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization?: undefined | undefined;
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            client: import("viem").Client<import("viem").Transport, import("viem").Chain | undefined, {
                address: import("viem").Address;
                nonceManager?: import("viem").NonceManager | undefined;
                sign?: ((parameters: {
                    hash: import("viem").Hash;
                }) => Promise<import("viem").Hex>) | undefined | undefined;
                signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
                signMessage: ({ message }: {
                    message: import("viem").SignableMessage;
                }) => Promise<import("viem").Hex>;
                signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                    serializer?: serializer | undefined;
                } | undefined) => Promise<import("viem").Hex>;
                signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
                publicKey: import("viem").Hex;
                source: string;
                type: "local";
            } | import("viem").JsonRpcAccount | undefined>;
            entryPoint: {
                abi: import("viem").Abi;
                address: import("viem").Address;
                version: import("viem/_types/account-abstraction/types/entryPointVersion").EntryPointVersion;
            };
            extend?: object | undefined;
            getAddress: () => Promise<import("viem").Address>;
            decodeCalls?: ((data: import("viem").Hex) => Promise<readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]>) | undefined | undefined;
            encodeCalls: (calls: readonly {
                to: import("viem").Hex;
                data?: import("viem").Hex | undefined;
                value?: bigint | undefined;
            }[]) => Promise<import("viem").Hex>;
            getFactoryArgs: () => Promise<{
                factory?: import("viem").Address | undefined;
                factoryData?: import("viem").Hex | undefined;
            }>;
            getNonce: (parameters?: {
                key?: bigint | undefined;
            } | undefined) => Promise<bigint>;
            getStubSignature: (parameters?: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest | undefined) => Promise<import("viem").Hex>;
            nonceKeyManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signMessage: (parameters: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            signUserOperation: (parameters: import("viem").UnionPartialBy<import("viem/_types/account-abstraction/types/userOperation").UserOperation, "sender"> & {
                chainId?: number | undefined;
            }) => Promise<import("viem").Hex>;
            userOperation?: {
                estimateGas?: ((userOperation: import("viem/_types/account-abstraction/types/userOperation").UserOperationRequest) => Promise<import("viem").ExactPartial<import("viem/_types/account-abstraction/types/userOperation").EstimateUserOperationGasReturnType> | undefined>) | undefined;
            } | undefined | undefined;
            authorization: {
                account: import("viem").PrivateKeyAccount;
                address: import("viem").Address;
            };
            address: import("viem").Address;
            isDeployed: () => Promise<boolean>;
            type: "smart";
            nonceManager?: undefined;
            signAuthorization?: undefined;
            signTransaction?: undefined;
            publicKey?: undefined;
            source?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: `0x${string}`;
            type: "json-rpc";
            extend?: undefined;
            nonceManager?: undefined;
            sign?: undefined;
            signAuthorization?: undefined;
            signMessage?: undefined;
            signTransaction?: undefined;
            signTypedData?: undefined;
            publicKey?: undefined;
            source?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    } | {
        value?: bigint | undefined;
        to?: `0x${string}` | null | undefined;
        account: {
            address: import("viem").Address;
            nonceManager?: import("viem").NonceManager | undefined;
            sign?: ((parameters: {
                hash: import("viem").Hash;
            }) => Promise<import("viem").Hex>) | undefined | undefined;
            signAuthorization?: ((parameters: import("viem").AuthorizationRequest) => Promise<import("viem/accounts").SignAuthorizationReturnType>) | undefined | undefined;
            signMessage: ({ message }: {
                message: import("viem").SignableMessage;
            }) => Promise<import("viem").Hex>;
            signTransaction: <serializer extends import("viem").SerializeTransactionFn<import("viem").TransactionSerializable> = import("viem").SerializeTransactionFn<import("viem").TransactionSerializable>, transaction extends Parameters<serializer>[0] = Parameters<serializer>[0]>(transaction: transaction, options?: {
                serializer?: serializer | undefined;
            } | undefined) => Promise<import("viem").Hex>;
            signTypedData: <const typedData extends import("viem").TypedData | Record<string, unknown>, primaryType extends keyof typedData | "EIP712Domain" = keyof typedData>(parameters: import("viem").TypedDataDefinition<typedData, primaryType>) => Promise<import("viem").Hex>;
            publicKey: import("viem").Hex;
            source: string;
            type: "local";
            extend?: undefined;
            client?: undefined;
            entryPoint?: undefined;
            getAddress?: undefined;
            decodeCalls?: undefined;
            encodeCalls?: undefined;
            getFactoryArgs?: undefined;
            getNonce?: undefined;
            getStubSignature?: undefined;
            nonceKeyManager?: undefined;
            signUserOperation?: undefined;
            userOperation?: undefined;
            authorization?: undefined;
            isDeployed?: undefined;
        };
        from: import("viem").Address;
        data?: `0x${string}` | undefined;
        blobs?: undefined;
        kzg?: undefined;
        maxFeePerBlobGas?: undefined | undefined;
        accessList?: import("viem").AccessList | undefined;
        sidecars?: undefined;
        authorizationList?: import("viem").AuthorizationList<number, boolean> | undefined;
        chain: import("viem").Chain;
        nonce: number;
        gas: bigint;
        type: "eip7702";
        blobVersionedHashes: never;
        gasPrice: never;
        maxFeePerGas: bigint;
        maxPriorityFeePerGas: bigint;
        chainId: number;
    }>;
}
