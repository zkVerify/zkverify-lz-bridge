export const zkVerifyOFTAdapterAbi = [
    {
        type: "constructor",
        inputs: [
            { name: "_localDecimals", type: "uint8", internalType: "uint8" },
            { name: "_lzEndpoint", type: "address", internalType: "address" },
            { name: "_delegate", type: "address", internalType: "address" },
        ],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "SEND",
        inputs: [],
        outputs: [{ name: "", type: "uint16", internalType: "uint16" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "SEND_AND_CALL",
        inputs: [],
        outputs: [{ name: "", type: "uint16", internalType: "uint16" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "allowInitializePath",
        inputs: [
            {
                name: "origin",
                type: "tuple",
                internalType: "struct Origin",
                components: [
                    { name: "srcEid", type: "uint32", internalType: "uint32" },
                    { name: "sender", type: "bytes32", internalType: "bytes32" },
                    { name: "nonce", type: "uint64", internalType: "uint64" },
                ],
            },
        ],
        outputs: [{ name: "", type: "bool", internalType: "bool" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "approvalRequired",
        inputs: [],
        outputs: [{ name: "", type: "bool", internalType: "bool" }],
        stateMutability: "pure",
    },
    {
        type: "function",
        name: "combineOptions",
        inputs: [
            { name: "_eid", type: "uint32", internalType: "uint32" },
            { name: "_msgType", type: "uint16", internalType: "uint16" },
            { name: "_extraOptions", type: "bytes", internalType: "bytes" },
        ],
        outputs: [{ name: "", type: "bytes", internalType: "bytes" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "decimalConversionRate",
        inputs: [],
        outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "endpoint",
        inputs: [],
        outputs: [
            {
                name: "",
                type: "address",
                internalType: "contract ILayerZeroEndpointV2",
            },
        ],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "enforcedOptions",
        inputs: [
            { name: "eid", type: "uint32", internalType: "uint32" },
            { name: "msgType", type: "uint16", internalType: "uint16" },
        ],
        outputs: [{ name: "enforcedOption", type: "bytes", internalType: "bytes" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "isComposeMsgSender",
        inputs: [
            {
                name: "",
                type: "tuple",
                internalType: "struct Origin",
                components: [
                    { name: "srcEid", type: "uint32", internalType: "uint32" },
                    { name: "sender", type: "bytes32", internalType: "bytes32" },
                    { name: "nonce", type: "uint64", internalType: "uint64" },
                ],
            },
            { name: "", type: "bytes", internalType: "bytes" },
            { name: "_sender", type: "address", internalType: "address" },
        ],
        outputs: [{ name: "", type: "bool", internalType: "bool" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "isPeer",
        inputs: [
            { name: "_eid", type: "uint32", internalType: "uint32" },
            { name: "_peer", type: "bytes32", internalType: "bytes32" },
        ],
        outputs: [{ name: "", type: "bool", internalType: "bool" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "lzReceive",
        inputs: [
            {
                name: "_origin",
                type: "tuple",
                internalType: "struct Origin",
                components: [
                    { name: "srcEid", type: "uint32", internalType: "uint32" },
                    { name: "sender", type: "bytes32", internalType: "bytes32" },
                    { name: "nonce", type: "uint64", internalType: "uint64" },
                ],
            },
            { name: "_guid", type: "bytes32", internalType: "bytes32" },
            { name: "_message", type: "bytes", internalType: "bytes" },
            { name: "_executor", type: "address", internalType: "address" },
            { name: "_extraData", type: "bytes", internalType: "bytes" },
        ],
        outputs: [],
        stateMutability: "payable",
    },
    {
        type: "function",
        name: "lzReceiveAndRevert",
        inputs: [
            {
                name: "_packets",
                type: "tuple[]",
                internalType: "struct InboundPacket[]",
                components: [
                    {
                        name: "origin",
                        type: "tuple",
                        internalType: "struct Origin",
                        components: [
                            {
                                name: "srcEid",
                                type: "uint32",
                                internalType: "uint32",
                            },
                            {
                                name: "sender",
                                type: "bytes32",
                                internalType: "bytes32",
                            },
                            { name: "nonce", type: "uint64", internalType: "uint64" },
                        ],
                    },
                    { name: "dstEid", type: "uint32", internalType: "uint32" },
                    {
                        name: "receiver",
                        type: "address",
                        internalType: "address",
                    },
                    { name: "guid", type: "bytes32", internalType: "bytes32" },
                    { name: "value", type: "uint256", internalType: "uint256" },
                    {
                        name: "executor",
                        type: "address",
                        internalType: "address",
                    },
                    { name: "message", type: "bytes", internalType: "bytes" },
                    { name: "extraData", type: "bytes", internalType: "bytes" },
                ],
            },
        ],
        outputs: [],
        stateMutability: "payable",
    },
    {
        type: "function",
        name: "lzReceiveSimulate",
        inputs: [
            {
                name: "_origin",
                type: "tuple",
                internalType: "struct Origin",
                components: [
                    { name: "srcEid", type: "uint32", internalType: "uint32" },
                    { name: "sender", type: "bytes32", internalType: "bytes32" },
                    { name: "nonce", type: "uint64", internalType: "uint64" },
                ],
            },
            { name: "_guid", type: "bytes32", internalType: "bytes32" },
            { name: "_message", type: "bytes", internalType: "bytes" },
            { name: "_executor", type: "address", internalType: "address" },
            { name: "_extraData", type: "bytes", internalType: "bytes" },
        ],
        outputs: [],
        stateMutability: "payable",
    },
    {
        type: "function",
        name: "msgInspector",
        inputs: [],
        outputs: [{ name: "", type: "address", internalType: "address" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "nextNonce",
        inputs: [
            { name: "", type: "uint32", internalType: "uint32" },
            { name: "", type: "bytes32", internalType: "bytes32" },
        ],
        outputs: [{ name: "nonce", type: "uint64", internalType: "uint64" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "oApp",
        inputs: [],
        outputs: [{ name: "", type: "address", internalType: "address" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "oAppVersion",
        inputs: [],
        outputs: [
            { name: "senderVersion", type: "uint64", internalType: "uint64" },
            {
                name: "receiverVersion",
                type: "uint64",
                internalType: "uint64",
            },
        ],
        stateMutability: "pure",
    },
    {
        type: "function",
        name: "oftVersion",
        inputs: [],
        outputs: [
            { name: "interfaceId", type: "bytes4", internalType: "bytes4" },
            { name: "version", type: "uint64", internalType: "uint64" },
        ],
        stateMutability: "pure",
    },
    {
        type: "function",
        name: "owner",
        inputs: [],
        outputs: [{ name: "", type: "address", internalType: "address" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "peers",
        inputs: [{ name: "eid", type: "uint32", internalType: "uint32" }],
        outputs: [{ name: "peer", type: "bytes32", internalType: "bytes32" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "preCrime",
        inputs: [],
        outputs: [{ name: "", type: "address", internalType: "address" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "quoteOFT",
        inputs: [
            {
                name: "_sendParam",
                type: "tuple",
                internalType: "struct SendParam",
                components: [
                    { name: "dstEid", type: "uint32", internalType: "uint32" },
                    { name: "to", type: "bytes32", internalType: "bytes32" },
                    {
                        name: "amountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "minAmountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "extraOptions",
                        type: "bytes",
                        internalType: "bytes",
                    },
                    { name: "composeMsg", type: "bytes", internalType: "bytes" },
                    { name: "oftCmd", type: "bytes", internalType: "bytes" },
                ],
            },
        ],
        outputs: [
            {
                name: "oftLimit",
                type: "tuple",
                internalType: "struct OFTLimit",
                components: [
                    {
                        name: "minAmountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "maxAmountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                ],
            },
            {
                name: "oftFeeDetails",
                type: "tuple[]",
                internalType: "struct OFTFeeDetail[]",
                components: [
                    {
                        name: "feeAmountLD",
                        type: "int256",
                        internalType: "int256",
                    },
                    {
                        name: "description",
                        type: "string",
                        internalType: "string",
                    },
                ],
            },
            {
                name: "oftReceipt",
                type: "tuple",
                internalType: "struct OFTReceipt",
                components: [
                    {
                        name: "amountSentLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "amountReceivedLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                ],
            },
        ],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "quoteSend",
        inputs: [
            {
                name: "_sendParam",
                type: "tuple",
                internalType: "struct SendParam",
                components: [
                    { name: "dstEid", type: "uint32", internalType: "uint32" },
                    { name: "to", type: "bytes32", internalType: "bytes32" },
                    {
                        name: "amountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "minAmountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "extraOptions",
                        type: "bytes",
                        internalType: "bytes",
                    },
                    { name: "composeMsg", type: "bytes", internalType: "bytes" },
                    { name: "oftCmd", type: "bytes", internalType: "bytes" },
                ],
            },
            { name: "_payInLzToken", type: "bool", internalType: "bool" },
        ],
        outputs: [
            {
                name: "msgFee",
                type: "tuple",
                internalType: "struct MessagingFee",
                components: [
                    {
                        name: "nativeFee",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "lzTokenFee",
                        type: "uint256",
                        internalType: "uint256",
                    },
                ],
            },
        ],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "renounceOwnership",
        inputs: [],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "send",
        inputs: [
            {
                name: "_sendParam",
                type: "tuple",
                internalType: "struct SendParam",
                components: [
                    { name: "dstEid", type: "uint32", internalType: "uint32" },
                    { name: "to", type: "bytes32", internalType: "bytes32" },
                    {
                        name: "amountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "minAmountLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "extraOptions",
                        type: "bytes",
                        internalType: "bytes",
                    },
                    { name: "composeMsg", type: "bytes", internalType: "bytes" },
                    { name: "oftCmd", type: "bytes", internalType: "bytes" },
                ],
            },
            {
                name: "_fee",
                type: "tuple",
                internalType: "struct MessagingFee",
                components: [
                    {
                        name: "nativeFee",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "lzTokenFee",
                        type: "uint256",
                        internalType: "uint256",
                    },
                ],
            },
            {
                name: "_refundAddress",
                type: "address",
                internalType: "address",
            },
        ],
        outputs: [
            {
                name: "msgReceipt",
                type: "tuple",
                internalType: "struct MessagingReceipt",
                components: [
                    { name: "guid", type: "bytes32", internalType: "bytes32" },
                    { name: "nonce", type: "uint64", internalType: "uint64" },
                    {
                        name: "fee",
                        type: "tuple",
                        internalType: "struct MessagingFee",
                        components: [
                            {
                                name: "nativeFee",
                                type: "uint256",
                                internalType: "uint256",
                            },
                            {
                                name: "lzTokenFee",
                                type: "uint256",
                                internalType: "uint256",
                            },
                        ],
                    },
                ],
            },
            {
                name: "oftReceipt",
                type: "tuple",
                internalType: "struct OFTReceipt",
                components: [
                    {
                        name: "amountSentLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                    {
                        name: "amountReceivedLD",
                        type: "uint256",
                        internalType: "uint256",
                    },
                ],
            },
        ],
        stateMutability: "payable",
    },
    {
        type: "function",
        name: "setDelegate",
        inputs: [{ name: "_delegate", type: "address", internalType: "address" }],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "setEnforcedOptions",
        inputs: [
            {
                name: "_enforcedOptions",
                type: "tuple[]",
                internalType: "struct EnforcedOptionParam[]",
                components: [
                    { name: "eid", type: "uint32", internalType: "uint32" },
                    { name: "msgType", type: "uint16", internalType: "uint16" },
                    { name: "options", type: "bytes", internalType: "bytes" },
                ],
            },
        ],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "setMsgInspector",
        inputs: [
            {
                name: "_msgInspector",
                type: "address",
                internalType: "address",
            },
        ],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "setPeer",
        inputs: [
            { name: "_eid", type: "uint32", internalType: "uint32" },
            { name: "_peer", type: "bytes32", internalType: "bytes32" },
        ],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "setPreCrime",
        inputs: [{ name: "_preCrime", type: "address", internalType: "address" }],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "function",
        name: "sharedDecimals",
        inputs: [],
        outputs: [{ name: "", type: "uint8", internalType: "uint8" }],
        stateMutability: "view",
    },
    {
        type: "function",
        name: "token",
        inputs: [],
        outputs: [{ name: "", type: "address", internalType: "address" }],
        stateMutability: "pure",
    },
    {
        type: "function",
        name: "transferOwnership",
        inputs: [{ name: "newOwner", type: "address", internalType: "address" }],
        outputs: [],
        stateMutability: "nonpayable",
    },
    {
        type: "event",
        name: "EnforcedOptionSet",
        inputs: [
            {
                name: "_enforcedOptions",
                type: "tuple[]",
                indexed: false,
                internalType: "struct EnforcedOptionParam[]",
                components: [
                    { name: "eid", type: "uint32", internalType: "uint32" },
                    { name: "msgType", type: "uint16", internalType: "uint16" },
                    { name: "options", type: "bytes", internalType: "bytes" },
                ],
            },
        ],
        anonymous: false,
    },
    {
        type: "event",
        name: "MsgInspectorSet",
        inputs: [
            {
                name: "inspector",
                type: "address",
                indexed: false,
                internalType: "address",
            },
        ],
        anonymous: false,
    },
    {
        type: "event",
        name: "OFTReceived",
        inputs: [
            {
                name: "guid",
                type: "bytes32",
                indexed: true,
                internalType: "bytes32",
            },
            {
                name: "srcEid",
                type: "uint32",
                indexed: false,
                internalType: "uint32",
            },
            {
                name: "toAddress",
                type: "address",
                indexed: true,
                internalType: "address",
            },
            {
                name: "amountReceivedLD",
                type: "uint256",
                indexed: false,
                internalType: "uint256",
            },
        ],
        anonymous: false,
    },
    {
        type: "event",
        name: "OFTSent",
        inputs: [
            {
                name: "guid",
                type: "bytes32",
                indexed: true,
                internalType: "bytes32",
            },
            {
                name: "dstEid",
                type: "uint32",
                indexed: false,
                internalType: "uint32",
            },
            {
                name: "fromAddress",
                type: "address",
                indexed: true,
                internalType: "address",
            },
            {
                name: "amountSentLD",
                type: "uint256",
                indexed: false,
                internalType: "uint256",
            },
            {
                name: "amountReceivedLD",
                type: "uint256",
                indexed: false,
                internalType: "uint256",
            },
        ],
        anonymous: false,
    },
    {
        type: "event",
        name: "OwnershipTransferred",
        inputs: [
            {
                name: "previousOwner",
                type: "address",
                indexed: true,
                internalType: "address",
            },
            {
                name: "newOwner",
                type: "address",
                indexed: true,
                internalType: "address",
            },
        ],
        anonymous: false,
    },
    {
        type: "event",
        name: "PeerSet",
        inputs: [
            {
                name: "eid",
                type: "uint32",
                indexed: false,
                internalType: "uint32",
            },
            {
                name: "peer",
                type: "bytes32",
                indexed: false,
                internalType: "bytes32",
            },
        ],
        anonymous: false,
    },
    {
        type: "event",
        name: "PreCrimeSet",
        inputs: [
            {
                name: "preCrimeAddress",
                type: "address",
                indexed: false,
                internalType: "address",
            },
        ],
        anonymous: false,
    },
    {
        type: "error",
        name: "AmountSDOverflowed",
        inputs: [{ name: "amountSD", type: "uint256", internalType: "uint256" }],
    },
    {
        type: "error",
        name: "CreditFailed",
        inputs: [
            { name: "to", type: "address", internalType: "address" },
            { name: "amountLD", type: "uint256", internalType: "uint256" },
            { name: "revertData", type: "bytes", internalType: "bytes" },
        ],
    },
    {
        type: "error",
        name: "IncorrectMessageValue",
        inputs: [
            { name: "provided", type: "uint256", internalType: "uint256" },
            { name: "required", type: "uint256", internalType: "uint256" },
        ],
    },
    { type: "error", name: "InvalidDelegate", inputs: [] },
    { type: "error", name: "InvalidEndpointCall", inputs: [] },
    { type: "error", name: "InvalidLocalDecimals", inputs: [] },
    {
        type: "error",
        name: "InvalidOptions",
        inputs: [{ name: "options", type: "bytes", internalType: "bytes" }],
    },
    { type: "error", name: "LzTokenUnavailable", inputs: [] },
    {
        type: "error",
        name: "NoPeer",
        inputs: [{ name: "eid", type: "uint32", internalType: "uint32" }],
    },
    {
        type: "error",
        name: "NotEnoughNative",
        inputs: [{ name: "msgValue", type: "uint256", internalType: "uint256" }],
    },
    {
        type: "error",
        name: "OnlyEndpoint",
        inputs: [{ name: "addr", type: "address", internalType: "address" }],
    },
    {
        type: "error",
        name: "OnlyPeer",
        inputs: [
            { name: "eid", type: "uint32", internalType: "uint32" },
            { name: "sender", type: "bytes32", internalType: "bytes32" },
        ],
    },
    { type: "error", name: "OnlySelf", inputs: [] },
    {
        type: "error",
        name: "OwnableInvalidOwner",
        inputs: [{ name: "owner", type: "address", internalType: "address" }],
    },
    {
        type: "error",
        name: "OwnableUnauthorizedAccount",
        inputs: [{ name: "account", type: "address", internalType: "address" }],
    },
    {
        type: "error",
        name: "SafeERC20FailedOperation",
        inputs: [{ name: "token", type: "address", internalType: "address" }],
    },
    {
        type: "error",
        name: "SimulationResult",
        inputs: [{ name: "result", type: "bytes", internalType: "bytes" }],
    },
    {
        type: "error",
        name: "SlippageExceeded",
        inputs: [
            { name: "amountLD", type: "uint256", internalType: "uint256" },
            { name: "minAmountLD", type: "uint256", internalType: "uint256" },
        ],
    },
];
export const zkVerifyTokenAbi = [
    {
        inputs: [
            {
                internalType: "string",
                name: "_name",
                type: "string",
            },
            {
                internalType: "string",
                name: "_symbol",
                type: "string",
            },
            {
                internalType: "address",
                name: "_lzEndpoint",
                type: "address",
            },
            {
                internalType: "address",
                name: "_delegate",
                type: "address",
            },
        ],
        stateMutability: "nonpayable",
        type: "constructor",
    },
    {
        inputs: [
            {
                internalType: "uint256",
                name: "amountSD",
                type: "uint256",
            },
        ],
        name: "AmountSDOverflowed",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "spender",
                type: "address",
            },
            {
                internalType: "uint256",
                name: "allowance",
                type: "uint256",
            },
            {
                internalType: "uint256",
                name: "needed",
                type: "uint256",
            },
        ],
        name: "ERC20InsufficientAllowance",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "sender",
                type: "address",
            },
            {
                internalType: "uint256",
                name: "balance",
                type: "uint256",
            },
            {
                internalType: "uint256",
                name: "needed",
                type: "uint256",
            },
        ],
        name: "ERC20InsufficientBalance",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "approver",
                type: "address",
            },
        ],
        name: "ERC20InvalidApprover",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "receiver",
                type: "address",
            },
        ],
        name: "ERC20InvalidReceiver",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "sender",
                type: "address",
            },
        ],
        name: "ERC20InvalidSender",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "spender",
                type: "address",
            },
        ],
        name: "ERC20InvalidSpender",
        type: "error",
    },
    {
        inputs: [],
        name: "InvalidDelegate",
        type: "error",
    },
    {
        inputs: [],
        name: "InvalidEndpointCall",
        type: "error",
    },
    {
        inputs: [],
        name: "InvalidLocalDecimals",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "bytes",
                name: "options",
                type: "bytes",
            },
        ],
        name: "InvalidOptions",
        type: "error",
    },
    {
        inputs: [],
        name: "LzTokenUnavailable",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "eid",
                type: "uint32",
            },
        ],
        name: "NoPeer",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "uint256",
                name: "msgValue",
                type: "uint256",
            },
        ],
        name: "NotEnoughNative",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "addr",
                type: "address",
            },
        ],
        name: "OnlyEndpoint",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "eid",
                type: "uint32",
            },
            {
                internalType: "bytes32",
                name: "sender",
                type: "bytes32",
            },
        ],
        name: "OnlyPeer",
        type: "error",
    },
    {
        inputs: [],
        name: "OnlySelf",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "owner",
                type: "address",
            },
        ],
        name: "OwnableInvalidOwner",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "account",
                type: "address",
            },
        ],
        name: "OwnableUnauthorizedAccount",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "token",
                type: "address",
            },
        ],
        name: "SafeERC20FailedOperation",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "bytes",
                name: "result",
                type: "bytes",
            },
        ],
        name: "SimulationResult",
        type: "error",
    },
    {
        inputs: [
            {
                internalType: "uint256",
                name: "amountLD",
                type: "uint256",
            },
            {
                internalType: "uint256",
                name: "minAmountLD",
                type: "uint256",
            },
        ],
        name: "SlippageExceeded",
        type: "error",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: true,
                internalType: "address",
                name: "owner",
                type: "address",
            },
            {
                indexed: true,
                internalType: "address",
                name: "spender",
                type: "address",
            },
            {
                indexed: false,
                internalType: "uint256",
                name: "value",
                type: "uint256",
            },
        ],
        name: "Approval",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "eid",
                        type: "uint32",
                    },
                    {
                        internalType: "uint16",
                        name: "msgType",
                        type: "uint16",
                    },
                    {
                        internalType: "bytes",
                        name: "options",
                        type: "bytes",
                    },
                ],
                indexed: false,
                internalType: "struct EnforcedOptionParam[]",
                name: "_enforcedOptions",
                type: "tuple[]",
            },
        ],
        name: "EnforcedOptionSet",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: false,
                internalType: "address",
                name: "inspector",
                type: "address",
            },
        ],
        name: "MsgInspectorSet",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: true,
                internalType: "bytes32",
                name: "guid",
                type: "bytes32",
            },
            {
                indexed: false,
                internalType: "uint32",
                name: "srcEid",
                type: "uint32",
            },
            {
                indexed: true,
                internalType: "address",
                name: "toAddress",
                type: "address",
            },
            {
                indexed: false,
                internalType: "uint256",
                name: "amountReceivedLD",
                type: "uint256",
            },
        ],
        name: "OFTReceived",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: true,
                internalType: "bytes32",
                name: "guid",
                type: "bytes32",
            },
            {
                indexed: false,
                internalType: "uint32",
                name: "dstEid",
                type: "uint32",
            },
            {
                indexed: true,
                internalType: "address",
                name: "fromAddress",
                type: "address",
            },
            {
                indexed: false,
                internalType: "uint256",
                name: "amountSentLD",
                type: "uint256",
            },
            {
                indexed: false,
                internalType: "uint256",
                name: "amountReceivedLD",
                type: "uint256",
            },
        ],
        name: "OFTSent",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: true,
                internalType: "address",
                name: "previousOwner",
                type: "address",
            },
            {
                indexed: true,
                internalType: "address",
                name: "newOwner",
                type: "address",
            },
        ],
        name: "OwnershipTransferred",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: false,
                internalType: "uint32",
                name: "eid",
                type: "uint32",
            },
            {
                indexed: false,
                internalType: "bytes32",
                name: "peer",
                type: "bytes32",
            },
        ],
        name: "PeerSet",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: false,
                internalType: "address",
                name: "preCrimeAddress",
                type: "address",
            },
        ],
        name: "PreCrimeSet",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            {
                indexed: true,
                internalType: "address",
                name: "from",
                type: "address",
            },
            {
                indexed: true,
                internalType: "address",
                name: "to",
                type: "address",
            },
            {
                indexed: false,
                internalType: "uint256",
                name: "value",
                type: "uint256",
            },
        ],
        name: "Transfer",
        type: "event",
    },
    {
        inputs: [],
        name: "SEND",
        outputs: [
            {
                internalType: "uint16",
                name: "",
                type: "uint16",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "SEND_AND_CALL",
        outputs: [
            {
                internalType: "uint16",
                name: "",
                type: "uint16",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "srcEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "sender",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint64",
                        name: "nonce",
                        type: "uint64",
                    },
                ],
                internalType: "struct Origin",
                name: "origin",
                type: "tuple",
            },
        ],
        name: "allowInitializePath",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "owner",
                type: "address",
            },
            {
                internalType: "address",
                name: "spender",
                type: "address",
            },
        ],
        name: "allowance",
        outputs: [
            {
                internalType: "uint256",
                name: "",
                type: "uint256",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "approvalRequired",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "pure",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "spender",
                type: "address",
            },
            {
                internalType: "uint256",
                name: "value",
                type: "uint256",
            },
        ],
        name: "approve",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "account",
                type: "address",
            },
        ],
        name: "balanceOf",
        outputs: [
            {
                internalType: "uint256",
                name: "",
                type: "uint256",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "_eid",
                type: "uint32",
            },
            {
                internalType: "uint16",
                name: "_msgType",
                type: "uint16",
            },
            {
                internalType: "bytes",
                name: "_extraOptions",
                type: "bytes",
            },
        ],
        name: "combineOptions",
        outputs: [
            {
                internalType: "bytes",
                name: "",
                type: "bytes",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "decimalConversionRate",
        outputs: [
            {
                internalType: "uint256",
                name: "",
                type: "uint256",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "decimals",
        outputs: [
            {
                internalType: "uint8",
                name: "",
                type: "uint8",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "endpoint",
        outputs: [
            {
                internalType: "contract ILayerZeroEndpointV2",
                name: "",
                type: "address",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "eid",
                type: "uint32",
            },
            {
                internalType: "uint16",
                name: "msgType",
                type: "uint16",
            },
        ],
        name: "enforcedOptions",
        outputs: [
            {
                internalType: "bytes",
                name: "enforcedOption",
                type: "bytes",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "srcEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "sender",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint64",
                        name: "nonce",
                        type: "uint64",
                    },
                ],
                internalType: "struct Origin",
                name: "",
                type: "tuple",
            },
            {
                internalType: "bytes",
                name: "",
                type: "bytes",
            },
            {
                internalType: "address",
                name: "_sender",
                type: "address",
            },
        ],
        name: "isComposeMsgSender",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "_eid",
                type: "uint32",
            },
            {
                internalType: "bytes32",
                name: "_peer",
                type: "bytes32",
            },
        ],
        name: "isPeer",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "srcEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "sender",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint64",
                        name: "nonce",
                        type: "uint64",
                    },
                ],
                internalType: "struct Origin",
                name: "_origin",
                type: "tuple",
            },
            {
                internalType: "bytes32",
                name: "_guid",
                type: "bytes32",
            },
            {
                internalType: "bytes",
                name: "_message",
                type: "bytes",
            },
            {
                internalType: "address",
                name: "_executor",
                type: "address",
            },
            {
                internalType: "bytes",
                name: "_extraData",
                type: "bytes",
            },
        ],
        name: "lzReceive",
        outputs: [],
        stateMutability: "payable",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        components: [
                            {
                                internalType: "uint32",
                                name: "srcEid",
                                type: "uint32",
                            },
                            {
                                internalType: "bytes32",
                                name: "sender",
                                type: "bytes32",
                            },
                            {
                                internalType: "uint64",
                                name: "nonce",
                                type: "uint64",
                            },
                        ],
                        internalType: "struct Origin",
                        name: "origin",
                        type: "tuple",
                    },
                    {
                        internalType: "uint32",
                        name: "dstEid",
                        type: "uint32",
                    },
                    {
                        internalType: "address",
                        name: "receiver",
                        type: "address",
                    },
                    {
                        internalType: "bytes32",
                        name: "guid",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint256",
                        name: "value",
                        type: "uint256",
                    },
                    {
                        internalType: "address",
                        name: "executor",
                        type: "address",
                    },
                    {
                        internalType: "bytes",
                        name: "message",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "extraData",
                        type: "bytes",
                    },
                ],
                internalType: "struct InboundPacket[]",
                name: "_packets",
                type: "tuple[]",
            },
        ],
        name: "lzReceiveAndRevert",
        outputs: [],
        stateMutability: "payable",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "srcEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "sender",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint64",
                        name: "nonce",
                        type: "uint64",
                    },
                ],
                internalType: "struct Origin",
                name: "_origin",
                type: "tuple",
            },
            {
                internalType: "bytes32",
                name: "_guid",
                type: "bytes32",
            },
            {
                internalType: "bytes",
                name: "_message",
                type: "bytes",
            },
            {
                internalType: "address",
                name: "_executor",
                type: "address",
            },
            {
                internalType: "bytes",
                name: "_extraData",
                type: "bytes",
            },
        ],
        name: "lzReceiveSimulate",
        outputs: [],
        stateMutability: "payable",
        type: "function",
    },
    {
        inputs: [],
        name: "msgInspector",
        outputs: [
            {
                internalType: "address",
                name: "",
                type: "address",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "name",
        outputs: [
            {
                internalType: "string",
                name: "",
                type: "string",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "",
                type: "uint32",
            },
            {
                internalType: "bytes32",
                name: "",
                type: "bytes32",
            },
        ],
        name: "nextNonce",
        outputs: [
            {
                internalType: "uint64",
                name: "nonce",
                type: "uint64",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "oApp",
        outputs: [
            {
                internalType: "address",
                name: "",
                type: "address",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "oAppVersion",
        outputs: [
            {
                internalType: "uint64",
                name: "senderVersion",
                type: "uint64",
            },
            {
                internalType: "uint64",
                name: "receiverVersion",
                type: "uint64",
            },
        ],
        stateMutability: "pure",
        type: "function",
    },
    {
        inputs: [],
        name: "oftVersion",
        outputs: [
            {
                internalType: "bytes4",
                name: "interfaceId",
                type: "bytes4",
            },
            {
                internalType: "uint64",
                name: "version",
                type: "uint64",
            },
        ],
        stateMutability: "pure",
        type: "function",
    },
    {
        inputs: [],
        name: "owner",
        outputs: [
            {
                internalType: "address",
                name: "",
                type: "address",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "eid",
                type: "uint32",
            },
        ],
        name: "peers",
        outputs: [
            {
                internalType: "bytes32",
                name: "peer",
                type: "bytes32",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "preCrime",
        outputs: [
            {
                internalType: "address",
                name: "",
                type: "address",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "dstEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "to",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint256",
                        name: "amountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "minAmountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "bytes",
                        name: "extraOptions",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "composeMsg",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "oftCmd",
                        type: "bytes",
                    },
                ],
                internalType: "struct SendParam",
                name: "_sendParam",
                type: "tuple",
            },
        ],
        name: "quoteOFT",
        outputs: [
            {
                components: [
                    {
                        internalType: "uint256",
                        name: "minAmountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "maxAmountLD",
                        type: "uint256",
                    },
                ],
                internalType: "struct OFTLimit",
                name: "oftLimit",
                type: "tuple",
            },
            {
                components: [
                    {
                        internalType: "int256",
                        name: "feeAmountLD",
                        type: "int256",
                    },
                    {
                        internalType: "string",
                        name: "description",
                        type: "string",
                    },
                ],
                internalType: "struct OFTFeeDetail[]",
                name: "oftFeeDetails",
                type: "tuple[]",
            },
            {
                components: [
                    {
                        internalType: "uint256",
                        name: "amountSentLD",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "amountReceivedLD",
                        type: "uint256",
                    },
                ],
                internalType: "struct OFTReceipt",
                name: "oftReceipt",
                type: "tuple",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "dstEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "to",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint256",
                        name: "amountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "minAmountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "bytes",
                        name: "extraOptions",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "composeMsg",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "oftCmd",
                        type: "bytes",
                    },
                ],
                internalType: "struct SendParam",
                name: "_sendParam",
                type: "tuple",
            },
            {
                internalType: "bool",
                name: "_payInLzToken",
                type: "bool",
            },
        ],
        name: "quoteSend",
        outputs: [
            {
                components: [
                    {
                        internalType: "uint256",
                        name: "nativeFee",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "lzTokenFee",
                        type: "uint256",
                    },
                ],
                internalType: "struct MessagingFee",
                name: "msgFee",
                type: "tuple",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "renounceOwnership",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "dstEid",
                        type: "uint32",
                    },
                    {
                        internalType: "bytes32",
                        name: "to",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint256",
                        name: "amountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "minAmountLD",
                        type: "uint256",
                    },
                    {
                        internalType: "bytes",
                        name: "extraOptions",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "composeMsg",
                        type: "bytes",
                    },
                    {
                        internalType: "bytes",
                        name: "oftCmd",
                        type: "bytes",
                    },
                ],
                internalType: "struct SendParam",
                name: "_sendParam",
                type: "tuple",
            },
            {
                components: [
                    {
                        internalType: "uint256",
                        name: "nativeFee",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "lzTokenFee",
                        type: "uint256",
                    },
                ],
                internalType: "struct MessagingFee",
                name: "_fee",
                type: "tuple",
            },
            {
                internalType: "address",
                name: "_refundAddress",
                type: "address",
            },
        ],
        name: "send",
        outputs: [
            {
                components: [
                    {
                        internalType: "bytes32",
                        name: "guid",
                        type: "bytes32",
                    },
                    {
                        internalType: "uint64",
                        name: "nonce",
                        type: "uint64",
                    },
                    {
                        components: [
                            {
                                internalType: "uint256",
                                name: "nativeFee",
                                type: "uint256",
                            },
                            {
                                internalType: "uint256",
                                name: "lzTokenFee",
                                type: "uint256",
                            },
                        ],
                        internalType: "struct MessagingFee",
                        name: "fee",
                        type: "tuple",
                    },
                ],
                internalType: "struct MessagingReceipt",
                name: "msgReceipt",
                type: "tuple",
            },
            {
                components: [
                    {
                        internalType: "uint256",
                        name: "amountSentLD",
                        type: "uint256",
                    },
                    {
                        internalType: "uint256",
                        name: "amountReceivedLD",
                        type: "uint256",
                    },
                ],
                internalType: "struct OFTReceipt",
                name: "oftReceipt",
                type: "tuple",
            },
        ],
        stateMutability: "payable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "_delegate",
                type: "address",
            },
        ],
        name: "setDelegate",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: "uint32",
                        name: "eid",
                        type: "uint32",
                    },
                    {
                        internalType: "uint16",
                        name: "msgType",
                        type: "uint16",
                    },
                    {
                        internalType: "bytes",
                        name: "options",
                        type: "bytes",
                    },
                ],
                internalType: "struct EnforcedOptionParam[]",
                name: "_enforcedOptions",
                type: "tuple[]",
            },
        ],
        name: "setEnforcedOptions",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "_msgInspector",
                type: "address",
            },
        ],
        name: "setMsgInspector",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "uint32",
                name: "_eid",
                type: "uint32",
            },
            {
                internalType: "bytes32",
                name: "_peer",
                type: "bytes32",
            },
        ],
        name: "setPeer",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "_preCrime",
                type: "address",
            },
        ],
        name: "setPreCrime",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [],
        name: "sharedDecimals",
        outputs: [
            {
                internalType: "uint8",
                name: "",
                type: "uint8",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "symbol",
        outputs: [
            {
                internalType: "string",
                name: "",
                type: "string",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "token",
        outputs: [
            {
                internalType: "address",
                name: "",
                type: "address",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "totalSupply",
        outputs: [
            {
                internalType: "uint256",
                name: "",
                type: "uint256",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "to",
                type: "address",
            },
            {
                internalType: "uint256",
                name: "value",
                type: "uint256",
            },
        ],
        name: "transfer",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "from",
                type: "address",
            },
            {
                internalType: "address",
                name: "to",
                type: "address",
            },
            {
                internalType: "uint256",
                name: "value",
                type: "uint256",
            },
        ],
        name: "transferFrom",
        outputs: [
            {
                internalType: "bool",
                name: "",
                type: "bool",
            },
        ],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            {
                internalType: "address",
                name: "newOwner",
                type: "address",
            },
        ],
        name: "transferOwnership",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
];
