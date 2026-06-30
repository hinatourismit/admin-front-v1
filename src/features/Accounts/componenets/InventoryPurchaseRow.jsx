import React, { useState } from "react";
import { RiCloseCircleFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "../../../axios";
import { BtnLoader } from "../../../components";
import { formatDate } from "../../../utils";

function InventoryPurchaseRow({
    transaction,
    index,
    transactions,
    setTransactions,
    cancellation,
}) {
    const [isLoading, setIsLoading] = useState({
        approved: false,
        cancelled: false,
    });
    const [error, setError] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);

    const handleApprove = async (index, status) => {
        try {
            setError("");
            setIsLoading((prev) => ({ ...prev, [status]: true }));
            const selectedTrans = transactions.find((_, ind) => ind === index);
            if (cancellation) {
                const response = await axios.patch(
                    `/account/purchase-cancellation/status/${selectedTrans._id}`,
                    { status },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else {
                const response = await axios.patch(
                    `/account/inventory/status/${selectedTrans._id}`,
                    { status },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            }

            setTransactions((prev) => {
                return prev.map((transaction, i) =>
                    i === index
                        ? { ...transaction, status: status }
                        : transaction
                );
            });
            setIsLoading((prev) => ({ ...prev, [status]: false }));
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            console.log(err);
            setIsLoading((prev) => ({ ...prev, [status]: false }));
        }
    };
    return (
        <tr key={index} className="border-b border-tableBorderColor">
            <td className="p-3 capitalize">
                <Link
                    to={`single/${transaction?._id}`}
                    className="text-blue-500 underline"
                >
                    {transaction?.referenceNo || "N/A"}
                </Link>
            </td>{" "}
            <td className="p-3 capitalize">
                <span>
                    {transaction?.vendorId?.name} (
                    {transaction?.vendorId?.vendorCode})
                </span>
            </td>
            <td className="p-3 capitalize">
                {transaction?.productType || "N/A"}
            </td>
            <td className="p-3 whitespace-nowrap">
                {transaction.createdAt
                    ? formatDate(transaction.createdAt, true)
                    : "N/A"}
            </td>
            <td className="p-3 whitespace-nowrap">
                {transaction?.netAmount?.toFixed(2) || 0.0} AED
            </td>
            <td className="p-3 whitespace-nowrap">
                {transaction?.vatAmount?.toFixed(2) || 0.0} AED
            </td>
            <td className="p-3 whitespace-nowrap">
                {transaction?.govtChargeAmount?.toFixed(2) || 0.0} AED
            </td>{" "}
            <td className="p-3 whitespace-nowrap">
                {transaction?.totalAmount?.toFixed(2) || 0.0} AED
            </td>{" "}
            {cancellation && (
                <td className="p-3 whitespace-nowrap">
                    {transaction?.cancellationChargeAmount?.toFixed(2) || 0.0}{" "}
                    AED
                </td>
            )}
            <td className="p-3 whitespace-nowrap">
                {transaction.status === "initated" ? (
                    <div className="flex gap-2 ">
                        {isLoading.approved ? (
                            <BtnLoader />
                        ) : (
                            <button
                                disabled={
                                    isLoading.approved || isLoading.cancelled
                                }
                                className="h-[32px] min-w-[32px] px-[10px]"
                                onClick={() => {
                                    handleApprove(index, "approved");
                                }}
                            >
                                <TiTick />
                            </button>
                        )}

                        {isLoading.cancelled ? (
                            <BtnLoader />
                        ) : (
                            <button
                                disabled={
                                    isLoading.approved || isLoading.cancelled
                                }
                                className="h-[32px] min-w-[32px] bg-red-500 px-[10px]"
                                onClick={() => {
                                    handleApprove(index, "cancelled");
                                }}
                            >
                                <RiCloseCircleFill />
                            </button>
                        )}
                    </div>
                ) : (
                    <span
                        className={
                            "text-[12px] capitalize px-3 rounded py-[2px] " +
                            (transaction.status === "approved"
                                ? "text-[#0ab39c] bg-[#0ab39c1A]"
                                : transaction.status === "cancelled"
                                ? "text-red-400 bg-red-100"
                                : "")
                        }
                    >
                        {transaction.status === "approved" ||
                        transaction.status === "cancelled"
                            ? transaction.status
                            : "N/A"}
                    </span>
                )}
            </td>
        </tr>
    );
}

export default InventoryPurchaseRow;
