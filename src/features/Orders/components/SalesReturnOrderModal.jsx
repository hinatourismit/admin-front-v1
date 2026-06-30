import React, { useEffect, useRef, useState } from "react";
import { MdClose, MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";

import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader, PageLoader, SelectDropdown } from "../../../components";
import axios from "../../../axios";
import { formatDate } from "../../../utils";
import { BsFillArrowRightCircleFill } from "react-icons/bs";

export default function SalesReturnOrderModal({
    setIsBookingConfirmationModalOpen,
    setOrderData,
    orderId,
    activityId,
    activity,
    bookingType,
    productType,
    itemType,
    agentId,
}) {
    const [data, setData] = useState({});
    const [paxDetails, setPaxDetails] = useState([]);
    const [transferDetails, setTransferDetails] = useState([]);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () =>
        setIsBookingConfirmationModalOpen(false)
    );
    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };


    const handleDataChange = (e, index, type = "pax") => {
        try {
            if (type === "pax") {
                setPaxDetails((prev) => {
                    const updated = [...prev];

                    // Get the field name from e.target.name
                    const fieldName = e.target.name;

                    // Dynamically calculate the totalAmount based on the fieldName
                    const targetValue = Number(e.target.value);
                    console.log(targetValue);
                    console.log(index, fieldName, targetValue, "index");

                    let combinedTotalAmount = 0;

                    // Update the totalAmount dynamically based on the fieldName
                    switch (fieldName) {
                        case "govtChargeAmount":
                            combinedTotalAmount =
                                (targetValue +
                                    Number(updated[index]?.netAmount) +
                                    Number(updated[index]?.vatAmount)) *
                                Number(updated[index]?.quantity);
                            break;
                        case "netAmount":
                            combinedTotalAmount =
                                (Number(updated[index]?.govtChargeAmount) +
                                    targetValue +
                                    Number(updated[index]?.vatAmount)) *
                                Number(updated[index]?.quantity);
                            break;
                        case "vatAmount":
                            combinedTotalAmount =
                                (Number(updated[index]?.govtChargeAmount) +
                                    Number(updated[index]?.netAmount) +
                                    targetValue) *
                                Number(updated[index]?.quantity);
                            break;
                        case "quantity":
                            combinedTotalAmount =
                                (Number(updated[index]?.govtChargeAmount) +
                                    Number(updated[index]?.netAmount) +
                                    Number(updated[index]?.vatAmount)) *
                                Number(targetValue);
                            break;
                        default:
                            combinedTotalAmount =
                                (Number(updated[index].govtChargeAmount) +
                                    Number(updated[index].netAmount) +
                                    Number(updated[index].vatAmount)) *
                                Number(updated[index].quantity);
                    }

                    updated[index] = {
                        ...updated[index],
                        [fieldName]: e.target.value,
                        totalAmount: combinedTotalAmount,
                    };

                    return updated;
                });
            } else {
                setTransferDetails((prev) => {
                    const updated = [...prev];

                    // Get the field name from e.target.name
                    const fieldName = e.target.name;

                    // Dynamically calculate the totalAmount based on the fieldName
                    const targetValue = Number(e.target.value);
                    console.log(targetValue);
                    console.log(index, fieldName, targetValue, "index");

                    let combinedTotalAmount = 0;

                    // Update the totalAmount dynamically based on the fieldName
                    switch (fieldName) {
                        case "govtChargeAmount":
                            combinedTotalAmount =
                                (targetValue +
                                    Number(updated[index]?.netAmount) +
                                    Number(updated[index]?.vatAmount)) *
                                Number(updated[index]?.quantity);
                            break;
                        case "netAmount":
                            combinedTotalAmount =
                                (Number(updated[index]?.govtChargeAmount) +
                                    targetValue +
                                    Number(updated[index]?.vatAmount)) *
                                Number(updated[index]?.quantity);
                            break;
                        case "vatAmount":
                            combinedTotalAmount =
                                (Number(updated[index]?.govtChargeAmount) +
                                    Number(updated[index]?.netAmount) +
                                    targetValue) *
                                Number(updated[index]?.quantity);
                            break;
                        case "quantity":
                            combinedTotalAmount =
                                (Number(updated[index]?.govtChargeAmount) +
                                    Number(updated[index]?.netAmount) +
                                    Number(updated[index]?.vatAmount)) *
                                Number(targetValue);
                            break;
                        default:
                            combinedTotalAmount =
                                (Number(updated[index].govtChargeAmount) +
                                    Number(updated[index].netAmount) +
                                    Number(updated[index].vatAmount)) *
                                Number(updated[index].quantity);
                    }

                    updated[index] = {
                        ...updated[index],
                        [fieldName]: e.target.value,
                        totalAmount: combinedTotalAmount,
                    };

                    return updated;
                });
            }
        } catch (e) {
            console.log(e);
        }
    };

    const fetchdata = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/sales/activity/${activityId}/order/${orderId}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const {
                isPaxDetails,
                paxDetails,
                isTransferDetails,
                transferDetails,
            } = response.data;

            setData((prev) => ({
                ...prev,
                isPaxDetails,
                isTransferDetails,
            }));

            setPaxDetails(paxDetails);
            setTransferDetails(transferDetails);
            setIsPageLoading(false);
        } catch (e) {}
    };

    const calculateSum = async () => {
        try {
            let combinedTotalAmount = 0;
            let combinedVatAmount = 0;
            let combinedGovtCharge = 0;
            let combinedNetAmount = 0;
            let combinedQuantity = 0;
            let combinedTransferTotalAmount = 0;
            let combinedTransferVatAmount = 0;
            let combinedTransferGovtCharge = 0;
            let combinedTransferNetAmount = 0;
            let combinedTransferQuantity = 0;

            for (let i = 0; i < paxDetails.length; i++) {
                let detail = paxDetails[i];

                combinedVatAmount += Number(detail.vatAmount);
                combinedGovtCharge += Number(detail.govtChargeAmount || 0);
                combinedNetAmount += Number(detail.netAmount);
                combinedQuantity += Number(detail.quantity);
                combinedTotalAmount +=
                    (Number(detail.govtChargeAmount || 0) +
                        Number(detail.netAmount || 0) +
                        Number(detail.vatAmount || 0)) *
                    Number(detail.quantity);
            }

            for (let i = 0; i < transferDetails.length; i++) {
                let detail = transferDetails[i];

                combinedVatAmount += Number(detail.vatAmount);
                combinedGovtCharge += Number(detail.govtChargeAmount || 0);
                combinedNetAmount += Number(detail.netAmount);
                combinedQuantity += Number(detail.quantity);
                combinedTotalAmount +=
                    (Number(detail.govtChargeAmount || 0) +
                        Number(detail.netAmount || 0) +
                        Number(detail.vatAmount || 0)) *
                    Number(detail.quantity);
            }

            setData((prev) => ({
                ...prev,
                totalAmount: combinedTotalAmount,
                netAmount: combinedNetAmount,
                vatAmount: combinedVatAmount,
                govtChargeAmount: combinedGovtCharge,
                quantity: combinedQuantity,
            }));
        } catch (err) {}
    };

    useEffect(() => {
        calculateSum();
    }, [paxDetails]);

    useEffect(() => {
        fetchdata();
    }, []);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);

            // Make the POST request
            const response = await axios.post(
                "/attractions/sales/cancellation/add",
                {
                    details: [...paxDetails, ...transferDetails],
                    bookingType: bookingType,
                    agentId,
                    productId: activityId,
                    orderId,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            setIsBookingConfirmationModalOpen(false);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[1300px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Update Sales Return</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsBookingConfirmationModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                {isPageLoading ? (
                    <PageLoader />
                ) : (
                    <form action="" onSubmit={handleSubmit}>
                        <div className="p-3">
                            <div className="mt-4 grid grid-cols-2">
                                <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                    <BsFillArrowRightCircleFill /> Purchase Data
                                </h1>
                                <div className="flex justify-end items-end  gap-[25px]">
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Quantity
                                        </span>
                                        <span className="font-[600] text-lg text-blue-600">
                                            {data?.quantity}
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Net Amount
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {data?.netAmount} AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Vat Amount
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {data?.vatAmount} AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Govt Charge
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {data?.govtChargeAmount} AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Total Amount
                                        </span>
                                        <span className="font-[600] text-lg text-green-600">
                                            {data?.totalAmount} AED
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                    <tr>
                                        <th className="p-2 border w-[35px]"></th>
                                        <th className="font-[500] p-2 border">
                                            Type
                                        </th>
                                        <th className="font-[500] p-2 border">
                                            Quantity
                                        </th>{" "}
                                        <th className="font-[500] p-2 border">
                                            Net Amount
                                        </th>{" "}
                                        <th className="font-[500] p-2 border">
                                            Vat
                                        </th>{" "}
                                        <th className="font-[500] p-2 border">
                                            Govt Charge
                                        </th>{" "}
                                        <th className="font-[500] p-2 border">
                                            Total Amount
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {paxDetails?.map((detail, index) => (
                                        <tr
                                            key={index}
                                            className="border-b border-tableBorderColor"
                                        >
                                            <td className="p-2 border w-[35px] min-w-[35px]">
                                                <div className="flex items-center justify-center">
                                                    <button
                                                        className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                        onClick={(
                                                            e
                                                        ) => {
                                                            deleteNewRow(
                                                                e,
                                                                ind
                                                            );
                                                        }}
                                                    >
                                                        -
                                                    </button>
                                                </div>
                                            </td>
                                            {detail.transfer === "without" && (
                                                <td className="border w-[140px] min-w-[140px] text-center">
                                                    {detail.paxType}
                                                </td>
                                            )}
                                            {detail.transfer === "shared" && (
                                                <td className="border w-[140px] min-w-[140px] text-center">
                                                    Shared
                                                </td>
                                            )}{" "}
                                            {detail.transfer === "private" && (
                                                <td className="border w-[140px] min-w-[140px] text-center">
                                                    {detail?.vehicleType?.name}
                                                </td>
                                            )}
                                            <td className="border w-[140px] min-w-[140px]">
                                                {" "}
                                                <input
                                                    type="number"
                                                    value={
                                                        detail.quantity || ""
                                                    }
                                                    name="quantity"
                                                    onChange={(e) => {
                                                        handleDataChange(
                                                            e,
                                                            index,
                                                            "pax"
                                                        );
                                                    }}
                                                    placeholder="Enter amount"
                                                    required
                                                />
                                            </td>{" "}
                                            <td className="border w-[140px] min-w-[140px]">
                                                {" "}
                                                <input
                                                    type="number"
                                                    value={
                                                        detail?.netAmount || ""
                                                    }
                                                    name="netAmount"
                                                    onChange={(e) => {
                                                        handleDataChange(
                                                            e,
                                                            index,
                                                            "pax"
                                                        );
                                                    }}
                                                    placeholder="Enter amount"
                                                    required
                                                />
                                            </td>{" "}
                                            <td className="border w-[140px] min-w-[140px]">
                                                {" "}
                                                <input
                                                    type="number"
                                                    value={
                                                        detail.vatAmount || ""
                                                    }
                                                    name="vatAmount"
                                                    onChange={(e) => {
                                                        handleDataChange(
                                                            e,
                                                            index,
                                                            "pax"
                                                        );
                                                    }}
                                                    placeholder="Enter amount"
                                                    required
                                                />
                                            </td>{" "}
                                            <td className="border w-[140px] min-w-[140px]">
                                                {" "}
                                                <input
                                                    type="number"
                                                    value={
                                                        detail.govtChargeAmount ||
                                                        ""
                                                    }
                                                    name="govtChargeAmount"
                                                    onChange={(e) => {
                                                        handleDataChange(
                                                            e,
                                                            index,
                                                            "pax"
                                                        );
                                                    }}
                                                    placeholder="Enter amount"
                                                    required
                                                />
                                            </td>{" "}
                                            <td className="border w-[140px] min-w-[140px]">
                                                {" "}
                                                <input
                                                    type="number"
                                                    value={
                                                        detail.totalAmount || ""
                                                    }
                                                    name="totalAmount"
                                                    onChange={(e) => {
                                                        handleChange(e, index);
                                                    }}
                                                    placeholder="Enter amount"
                                                    required
                                                />
                                            </td>{" "}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {data.isTransferDetails === true && (
                                <>
                                    {" "}
                                    <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                        <BsFillArrowRightCircleFill /> Transfer
                                        Data
                                    </h1>
                                    <table className="w-full">
                                        <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                            <tr>
                                                <th className="p-2 border w-[35px]"></th>
                                                <th className="font-[500] p-2 border">
                                                    Type
                                                </th>
                                                <th className="font-[500] p-2 border">
                                                    Quantity
                                                </th>{" "}
                                                <th className="font-[500] p-2 border">
                                                    Net Amount
                                                </th>{" "}
                                                <th className="font-[500] p-2 border">
                                                    Vat
                                                </th>{" "}
                                                <th className="font-[500] p-2 border">
                                                    Govt Charge
                                                </th>{" "}
                                                <th className="font-[500] p-2 border">
                                                    Total Amount
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            {transferDetails?.map(
                                                (detail, index) => (
                                                    <tr
                                                        key={index}
                                                        className="border-b border-tableBorderColor"
                                                    >
                                                        <td className="p-2 border w-[35px] min-w-[35px]">
                                                            <div className="flex items-center justify-center">
                                                                <button
                                                                    className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                                    // onClick={(
                                                                    //     e
                                                                    // ) => {
                                                                    //     deleteNewRow(
                                                                    //         e,
                                                                    //         ind
                                                                    //     );
                                                                    // }}
                                                                >
                                                                    -
                                                                </button>
                                                            </div>
                                                        </td>
                                                        {detail.transfer ===
                                                            "without" && (
                                                            <td className="border w-[140px] min-w-[140px] text-center">
                                                                {detail.paxType}
                                                            </td>
                                                        )}
                                                        {detail.transfer ===
                                                            "shared" && (
                                                            <td className="border w-[140px] min-w-[140px] text-center">
                                                                Shared
                                                            </td>
                                                        )}{" "}
                                                        {detail.transfer ===
                                                            "private" && (
                                                            <td className="border w-[140px] min-w-[140px] text-center">
                                                                {
                                                                    detail?.vehicleName
                                                                }
                                                            </td>
                                                        )}
                                                        <td className="border w-[140px] min-w-[140px]">
                                                            {" "}
                                                            <input
                                                                type="number"
                                                                value={
                                                                    detail.quantity ||
                                                                    ""
                                                                }
                                                                name="quantity"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleDataChange(
                                                                        e,
                                                                        index,
                                                                        "transfer"
                                                                    );
                                                                }}
                                                                placeholder="Enter amount"
                                                                required
                                                            />
                                                        </td>{" "}
                                                        <td className="border w-[140px] min-w-[140px]">
                                                            {" "}
                                                            <input
                                                                type="number"
                                                                value={
                                                                    detail?.netAmount ||
                                                                    ""
                                                                }
                                                                name="netAmount"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleDataChange(
                                                                        e,
                                                                        index,
                                                                        "transfer"
                                                                    );
                                                                }}
                                                                placeholder="Enter amount"
                                                                required
                                                            />
                                                        </td>{" "}
                                                        <td className="border w-[140px] min-w-[140px]">
                                                            {" "}
                                                            <input
                                                                type="number"
                                                                value={
                                                                    detail.vatAmount ||
                                                                    ""
                                                                }
                                                                name="vatAmount"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleDataChange(
                                                                        e,
                                                                        index,
                                                                        "transfer"
                                                                    );
                                                                }}
                                                                placeholder="Enter amount"
                                                                required
                                                            />
                                                        </td>{" "}
                                                        <td className="border w-[140px] min-w-[140px]">
                                                            {" "}
                                                            <input
                                                                type="number"
                                                                value={
                                                                    detail.govtChargeAmount ||
                                                                    ""
                                                                }
                                                                name="govtChargeAmount"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleDataChange(
                                                                        e,
                                                                        index,
                                                                        "transfer"
                                                                    );
                                                                }}
                                                                placeholder="Enter amount"
                                                                required
                                                            />
                                                        </td>{" "}
                                                        <td className="border w-[140px] min-w-[140px]">
                                                            {" "}
                                                            <input
                                                                type="number"
                                                                value={
                                                                    detail.totalAmount ||
                                                                    ""
                                                                }
                                                                name="totalAmount"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleChange(
                                                                        e,
                                                                        index
                                                                    );
                                                                }}
                                                                placeholder="Enter amount"
                                                                required
                                                            />
                                                        </td>{" "}
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </>
                            )}
                        </div>
                        <div className="p-5">
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                <button
                                    className="bg-slate-300 text-textColor px-[15px]"
                                    type="button"
                                    // onClick={() => setIsInventoryModal(false)}
                                >
                                    Cancel
                                </button>
                                <button className="w-[160px]">
                                    {isLoading ? <BtnLoader /> : "Add "}
                                </button>
                            </div>
                        </div>{" "}
                    </form>
                )}
            </div>
        </div>
    );
}

SalesReturnOrderModal;
