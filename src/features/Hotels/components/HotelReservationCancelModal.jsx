import React, { useState, useRef, useEffect } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";

import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader } from "../../../components";
import axios from "../../../axios";

function HotelReservationCancelModal({
    setIsCancelModal,
    orderId,
    setOrderData,
    netPrice,
    currentCost,
    cancellationPolicies,
    service = "b2b",
    isApiConnected = false,
    totalFee = 0,
}) {
    const [data, setData] = useState({
        cancellationRemark: "",
        vendorCancellationChargePurchase: 0,
        agentCancellationChargeSales: 0,
        purchaseReturn: true,
        salesReturn: true,
    });

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => setIsCancelModal(false));
    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const response = await axios.post(
                `/hotels/orders/${service}/cancel/${orderId}`,
                data,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setOrderData((prev) => {
                return {
                    ...prev,
                    status: response?.data?.status,
                    cancellations: [
                        response?.data?.orderCancellation,
                        ...prev.cancellations,
                    ],
                };
            });
            setIsLoading(false);
            setIsCancelModal(false);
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
                        return {
                            ...prev,
                            vendorCancellationChargePurchase: 0,
                        };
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
                    <h2 className="font-medium mb-2">Cancel Reservation</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsCancelModal(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form className="space-y-3" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="">Cancellation Remark</label>
                            <textarea
                                placeholder="Enter cancellation remark"
                                name="cancellationRemark"
                                value={data.cancellationRemark || ""}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-4">
                            {/* Checkboxes */}
                            <div className="flex items-center space-x-6">
                                <label className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        checked={data.purchaseReturn}
                                        onChange={(e) =>
                                            setData((prev) => ({
                                                ...prev,
                                                purchaseReturn:
                                                    e.target.checked,
                                            }))
                                        }
                                    />
                                    <span>Purchase Return</span>
                                </label>

                                <label className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        checked={data.salesReturn}
                                        onChange={(e) =>
                                            setData((prev) => ({
                                                ...prev,
                                                salesReturn: e.target.checked,
                                            }))
                                        }
                                    />
                                    <span>Sales Return</span>
                                </label>
                            </div>

                            {/* Purchase Return Charges */}
                            <div className="border p-4 rounded-md bg-gray-50 space-y-4">
                                <h3 className="font-semibold text-gray-700">
                                    Purchase Return Charges
                                </h3>

                                {/* Vendor Cancellation */}
                                <div>
                                    <label>Vendor Cancellation Charge *</label>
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

                            {/* Sales Return Charges */}

                            <div className="border p-4 rounded-md bg-gray-50 space-y-4">
                                <h3 className="font-semibold text-gray-700">
                                    Sales Return Charges
                                </h3>

                                {/* Agent Cancellation */}
                                <div>
                                    <label>Agent Cancellation Charge *</label>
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
                                onClick={() => setIsCancelModal(false)}
                            >
                                Cancel
                            </button>
                            <button className="w-[140px]">
                                {isLoading ? <BtnLoader /> : "Cancel Order"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default HotelReservationCancelModal;
