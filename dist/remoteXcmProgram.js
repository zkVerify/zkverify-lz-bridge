export function remoteXcmProgram(api, xcmVersion, { xcmExecutionFeeEstimate, doubleEncodedCalldata, refundAddress, }) {
    return api.createType("XcmVersionedXcm", {
        [xcmVersion]: [
            {
                WithdrawAsset: [
                    {
                        id: {
                            parents: 1,
                            interior: "Here",
                        },
                        fun: {
                            Fungible: xcmExecutionFeeEstimate,
                        },
                    },
                ],
            },
            {
                BuyExecution: {
                    fees: {
                        id: {
                            parents: 1,
                            interior: "Here",
                        },
                        fun: {
                            Fungible: xcmExecutionFeeEstimate,
                        },
                    },
                    weightLimit: "Unlimited",
                },
            },
            {
                Transact: {
                    originKind: "SovereignAccount",
                    fallbackMaxWeight: null,
                    call: {
                        encoded: doubleEncodedCalldata,
                    },
                },
            },
            {
                RefundSurplus: null,
            },
            {
                DepositAsset: {
                    assets: {
                        Wild: {
                            AllCounted: 1,
                        },
                    },
                    beneficiary: {
                        parents: 0,
                        interior: {
                            X1: [
                                {
                                    AccountKey20: {
                                        network: null,
                                        key: refundAddress,
                                    },
                                },
                            ],
                        },
                    },
                },
            },
        ],
    });
}
