export declare const zkVerifyNativeOFTAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "_localDecimals";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }, {
        readonly name: "_lzEndpoint";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_delegate";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "SEND";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "SEND_AND_CALL";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "allowInitializePath";
    readonly inputs: readonly [{
        readonly name: "origin";
        readonly type: "tuple";
        readonly internalType: "struct Origin";
        readonly components: readonly [{
            readonly name: "srcEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "sender";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "nonce";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "approvalRequired";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "combineOptions";
    readonly inputs: readonly [{
        readonly name: "_eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "_msgType";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "_extraOptions";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "decimalConversionRate";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "endpoint";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract ILayerZeroEndpointV2";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "enforcedOptions";
    readonly inputs: readonly [{
        readonly name: "eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "msgType";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [{
        readonly name: "enforcedOption";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "isComposeMsgSender";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct Origin";
        readonly components: readonly [{
            readonly name: "srcEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "sender";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "nonce";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }];
    }, {
        readonly name: "";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "_sender";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "isPeer";
    readonly inputs: readonly [{
        readonly name: "_eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "_peer";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "lzReceive";
    readonly inputs: readonly [{
        readonly name: "_origin";
        readonly type: "tuple";
        readonly internalType: "struct Origin";
        readonly components: readonly [{
            readonly name: "srcEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "sender";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "nonce";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }];
    }, {
        readonly name: "_guid";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "_message";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "_executor";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_extraData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "lzReceiveAndRevert";
    readonly inputs: readonly [{
        readonly name: "_packets";
        readonly type: "tuple[]";
        readonly internalType: "struct InboundPacket[]";
        readonly components: readonly [{
            readonly name: "origin";
            readonly type: "tuple";
            readonly internalType: "struct Origin";
            readonly components: readonly [{
                readonly name: "srcEid";
                readonly type: "uint32";
                readonly internalType: "uint32";
            }, {
                readonly name: "sender";
                readonly type: "bytes32";
                readonly internalType: "bytes32";
            }, {
                readonly name: "nonce";
                readonly type: "uint64";
                readonly internalType: "uint64";
            }];
        }, {
            readonly name: "dstEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "receiver";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "guid";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "value";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "executor";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "message";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "extraData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "lzReceiveSimulate";
    readonly inputs: readonly [{
        readonly name: "_origin";
        readonly type: "tuple";
        readonly internalType: "struct Origin";
        readonly components: readonly [{
            readonly name: "srcEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "sender";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "nonce";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }];
    }, {
        readonly name: "_guid";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "_message";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "_executor";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_extraData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "msgInspector";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "nextNonce";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly outputs: readonly [{
        readonly name: "nonce";
        readonly type: "uint64";
        readonly internalType: "uint64";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "oApp";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "oAppVersion";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "senderVersion";
        readonly type: "uint64";
        readonly internalType: "uint64";
    }, {
        readonly name: "receiverVersion";
        readonly type: "uint64";
        readonly internalType: "uint64";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "oftVersion";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "interfaceId";
        readonly type: "bytes4";
        readonly internalType: "bytes4";
    }, {
        readonly name: "version";
        readonly type: "uint64";
        readonly internalType: "uint64";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "owner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "peers";
    readonly inputs: readonly [{
        readonly name: "eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }];
    readonly outputs: readonly [{
        readonly name: "peer";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "preCrime";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "quoteOFT";
    readonly inputs: readonly [{
        readonly name: "_sendParam";
        readonly type: "tuple";
        readonly internalType: "struct SendParam";
        readonly components: readonly [{
            readonly name: "dstEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "to";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "amountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "minAmountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "extraOptions";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "composeMsg";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "oftCmd";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "oftLimit";
        readonly type: "tuple";
        readonly internalType: "struct OFTLimit";
        readonly components: readonly [{
            readonly name: "minAmountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "maxAmountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }, {
        readonly name: "oftFeeDetails";
        readonly type: "tuple[]";
        readonly internalType: "struct OFTFeeDetail[]";
        readonly components: readonly [{
            readonly name: "feeAmountLD";
            readonly type: "int256";
            readonly internalType: "int256";
        }, {
            readonly name: "description";
            readonly type: "string";
            readonly internalType: "string";
        }];
    }, {
        readonly name: "oftReceipt";
        readonly type: "tuple";
        readonly internalType: "struct OFTReceipt";
        readonly components: readonly [{
            readonly name: "amountSentLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "amountReceivedLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "quoteSend";
    readonly inputs: readonly [{
        readonly name: "_sendParam";
        readonly type: "tuple";
        readonly internalType: "struct SendParam";
        readonly components: readonly [{
            readonly name: "dstEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "to";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "amountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "minAmountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "extraOptions";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "composeMsg";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "oftCmd";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "_payInLzToken";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [{
        readonly name: "msgFee";
        readonly type: "tuple";
        readonly internalType: "struct MessagingFee";
        readonly components: readonly [{
            readonly name: "nativeFee";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "lzTokenFee";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "renounceOwnership";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "send";
    readonly inputs: readonly [{
        readonly name: "_sendParam";
        readonly type: "tuple";
        readonly internalType: "struct SendParam";
        readonly components: readonly [{
            readonly name: "dstEid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "to";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "amountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "minAmountLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "extraOptions";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "composeMsg";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "oftCmd";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }, {
        readonly name: "_fee";
        readonly type: "tuple";
        readonly internalType: "struct MessagingFee";
        readonly components: readonly [{
            readonly name: "nativeFee";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "lzTokenFee";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }, {
        readonly name: "_refundAddress";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "msgReceipt";
        readonly type: "tuple";
        readonly internalType: "struct MessagingReceipt";
        readonly components: readonly [{
            readonly name: "guid";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "nonce";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "fee";
            readonly type: "tuple";
            readonly internalType: "struct MessagingFee";
            readonly components: readonly [{
                readonly name: "nativeFee";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }, {
                readonly name: "lzTokenFee";
                readonly type: "uint256";
                readonly internalType: "uint256";
            }];
        }];
    }, {
        readonly name: "oftReceipt";
        readonly type: "tuple";
        readonly internalType: "struct OFTReceipt";
        readonly components: readonly [{
            readonly name: "amountSentLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "amountReceivedLD";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "setDelegate";
    readonly inputs: readonly [{
        readonly name: "_delegate";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setEnforcedOptions";
    readonly inputs: readonly [{
        readonly name: "_enforcedOptions";
        readonly type: "tuple[]";
        readonly internalType: "struct EnforcedOptionParam[]";
        readonly components: readonly [{
            readonly name: "eid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "msgType";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "options";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setMsgInspector";
    readonly inputs: readonly [{
        readonly name: "_msgInspector";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setPeer";
    readonly inputs: readonly [{
        readonly name: "_eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "_peer";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setPreCrime";
    readonly inputs: readonly [{
        readonly name: "_preCrime";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "sharedDecimals";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "token";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "transferOwnership";
    readonly inputs: readonly [{
        readonly name: "newOwner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "EnforcedOptionSet";
    readonly inputs: readonly [{
        readonly name: "_enforcedOptions";
        readonly type: "tuple[]";
        readonly indexed: false;
        readonly internalType: "struct EnforcedOptionParam[]";
        readonly components: readonly [{
            readonly name: "eid";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "msgType";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "options";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "MsgInspectorSet";
    readonly inputs: readonly [{
        readonly name: "inspector";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OFTReceived";
    readonly inputs: readonly [{
        readonly name: "guid";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "srcEid";
        readonly type: "uint32";
        readonly indexed: false;
        readonly internalType: "uint32";
    }, {
        readonly name: "toAddress";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amountReceivedLD";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OFTSent";
    readonly inputs: readonly [{
        readonly name: "guid";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "dstEid";
        readonly type: "uint32";
        readonly indexed: false;
        readonly internalType: "uint32";
    }, {
        readonly name: "fromAddress";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amountSentLD";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountReceivedLD";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferred";
    readonly inputs: readonly [{
        readonly name: "previousOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "newOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "PeerSet";
    readonly inputs: readonly [{
        readonly name: "eid";
        readonly type: "uint32";
        readonly indexed: false;
        readonly internalType: "uint32";
    }, {
        readonly name: "peer";
        readonly type: "bytes32";
        readonly indexed: false;
        readonly internalType: "bytes32";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "PreCrimeSet";
    readonly inputs: readonly [{
        readonly name: "preCrimeAddress";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "AmountSDOverflowed";
    readonly inputs: readonly [{
        readonly name: "amountSD";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "CreditFailed";
    readonly inputs: readonly [{
        readonly name: "to";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "amountLD";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "revertData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
}, {
    readonly type: "error";
    readonly name: "IncorrectMessageValue";
    readonly inputs: readonly [{
        readonly name: "provided";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "required";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "InvalidDelegate";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidEndpointCall";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidLocalDecimals";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidOptions";
    readonly inputs: readonly [{
        readonly name: "options";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
}, {
    readonly type: "error";
    readonly name: "LzTokenUnavailable";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoPeer";
    readonly inputs: readonly [{
        readonly name: "eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }];
}, {
    readonly type: "error";
    readonly name: "NotEnoughNative";
    readonly inputs: readonly [{
        readonly name: "msgValue";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "OnlyEndpoint";
    readonly inputs: readonly [{
        readonly name: "addr";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "OnlyPeer";
    readonly inputs: readonly [{
        readonly name: "eid";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "sender";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
}, {
    readonly type: "error";
    readonly name: "OnlySelf";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OwnableInvalidOwner";
    readonly inputs: readonly [{
        readonly name: "owner";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "OwnableUnauthorizedAccount";
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "SafeERC20FailedOperation";
    readonly inputs: readonly [{
        readonly name: "token";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "SimulationResult";
    readonly inputs: readonly [{
        readonly name: "result";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
}, {
    readonly type: "error";
    readonly name: "SlippageExceeded";
    readonly inputs: readonly [{
        readonly name: "amountLD";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "minAmountLD";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}];
