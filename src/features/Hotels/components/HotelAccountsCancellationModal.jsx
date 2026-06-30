import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

import { useHandleClickOutside } from "../../../hooks";
import { MdClose } from "react-icons/md";
import { BtnLoader } from "../../../components";
import axios from "../../../axios";
import { toast } from "../../../utils/toast";

export default function HotelAccountsCancellationModal({
    setAccountsCancellation,
    hotelOrder,
    netPrice,
    currentCost,
    cancellationPolicies,
    totalFee = 0,
    cancellation,
}) {
    const [data, setData] = useState({
        vendorCancellationChargePurchase: 0,
        agentCancellationChargeSales: 0,
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => setAccountsCancellation(""));
    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const response = await axios.post(
                `/hotels/${cancellation}-cancellation/request/${hotelOrder._id}`,
                data,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            toast.success(response.data?.message);

            setIsLoading(false);
            setAccountsCancellation("");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, try again"
            );
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (cancellationPolicies?.length > 0) {
            for (let i = 0; i < cancellationPolicies?.length; i++) {
                const policy = cancellationPolicies[i];
                if (new Date(policy?.from) <= new Date()) {
                    setData((prev) => {
                        return {
                            ...prev,
                            vendorCancellationChargePurchase: policy?.amount,
                        };
                    });
                    break;
                }

                if (i === cancellationPolicies?.length - 1) {
                    setData((prev) => {
                        return { ...prev, vendorCancellationChargePurchase: 0 };
                    });
                }
            }
        }
    }, [cancellationPolicies]);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Cancellation Request</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setAccountsCancellation("")}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form className="space-y-3" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            {/* Purchase Return Charges */}
                            {cancellation === "purchase" && (
                                <div className="border p-4 rounded-md bg-gray-50 space-y-4">
                                    <h3 className="font-semibold text-gray-700">
                                        Purchase Return Charges
                                    </h3>

                                    {/* Vendor Cancellation */}
                                    <div>
                                        <label>
                                            Vendor Cancellation Charge *
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="0"
                                            value={
                                                data.vendorCancellationChargePurchase ||
                                                0
                                            }
                                            onChange={(e) => {
                                                const value = Number(
                                                    e.target.value
                                                );
                                                setData((prev) => ({
                                                    ...prev,
                                                    vendorCancellationChargePurchase:
                                                        value > currentCost
                                                            ? currentCost
                                                            : value,
                                                }));
                                            }}
                                            required
                                        />
                                        <span className="block text-sm text-grayColor mt-1">
                                            Purchase return amount:{" "}
                                            <span className="font-medium text-[#333]">
                                                {currentCost -
                                                    totalFee -
                                                    Number(
                                                        data.vendorCancellationChargePurchase
                                                    )}{" "}
                                                AED
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Sales Return Charges */}

                            {cancellation === "sales" && (
                                <div className="border p-4 rounded-md bg-gray-50 space-y-4">
                                    <h3 className="font-semibold text-gray-700">
                                        Sales Return Charges
                                    </h3>

                                    {/* Agent Cancellation */}
                                    <div>
                                        <label>
                                            Agent Cancellation Charge *
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="0"
                                            value={
                                                data.agentCancellationChargeSales ||
                                                0
                                            }
                                            onChange={(e) => {
                                                const value = Number(
                                                    e.target.value
                                                );
                                                setData((prev) => ({
                                                    ...prev,
                                                    agentCancellationChargeSales:
                                                        value > netPrice
                                                            ? netPrice
                                                            : value,
                                                }));
                                            }}
                                            required
                                        />
                                        <span className="block text-sm text-grayColor mt-1">
                                            Sales return amount / Refund amount:{" "}
                                            <span className="font-medium text-[#333]">
                                                {netPrice -
                                                    totalFee -
                                                    Number(
                                                        data.agentCancellationChargeSales
                                                    )}{" "}
                                                AED
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                onClick={() => setAccountsCancellation("")}
                            >
                                Cancel
                            </button>
                            <button disabled={isLoading} className="w-[140px]">
                                {isLoading ? <BtnLoader /> : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
