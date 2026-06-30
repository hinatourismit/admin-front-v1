import React, { useState } from "react";
import { BiCross } from "react-icons/bi";
import { RiCloseCircleFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "../../../axios";
import { BtnLoader, Pagination } from "../../../components";
import { formatDate } from "../../../utils";
import InventoryPurchaseModal from "./InventoryPurchaseModal";

export default function AccountSalesTable({
    transactions,
    filters,
    setFilters,
    setTransactions,
    cancellation = false,
}) {
    const [isModal, setIsModal] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const { jwtToken } = useSelector((state) => state.admin);

    const handleApprove = async (index, status) => {
        try {
            setError("");
            setIsLoading(true);
            const selectedTrans = transactions.find((_, ind) => ind === index);
            setSelectedTransaction(selectedTrans);
            if (cancellation) {
                const response = await axios.patch(
                    `/account/sales-cancellation/status/${selectedTrans._id}`,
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
            setIsLoading(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Reference No</th>
                            {/* <th className="font-[500] p-3">Agent</th> */}
                            <th className="font-[500] p-3">Product</th>
                            <th className="font-[500] p-3">Date & Time</th>
                            <th className="font-[500] p-3">Net Amount</th>
                            <th className="font-[500] p-3">Tax</th>
                            <th className="font-[500] p-3">Govt Charge </th>
                            <th className="font-[500] p-3">
                                Total Amount
                            </th>{" "}
                            {cancellation && (
                                <th className="font-[500] p-3">
                                    Cancellation Charge{" "}
                                </th>
                            )}
                            <th className="font-[500] p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {transactions?.map((transaction, index) => {
                            return (
                                <tr
                                    key={index}
                                    className="border-b border-tableBorderColor"
                                >
                                    <td className="p-3 capitalize">
                                        <Link
                                            to={`single/${transaction?._id}`}
                                            className="text-blue-500 underline"
                                        >
                                            {transaction?.referenceNo || "N/A"}
                                        </Link>
                                    </td>{" "}
                                    {/* <td className="p-3 capitalize">
                                        <span>
                                            {transaction?.vendorId?.name} (
                                            {transaction?.vendorId?.vendorCode})
                                        </span>
                                    </td> */}
                                    <td className="p-3 capitalize">
                                        {transaction?.productType || "N/A"}
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {transaction.createdAt
                                            ? formatDate(
                                                  transaction.createdAt,
                                                  true
                                              )
                                            : "N/A"}
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {transaction?.netAmount?.toFixed(2) ||
                                            0.0}{" "}
                                        AED
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {transaction?.vatAmount?.toFixed(2) ||
                                            0.0}{" "}
                                        AED
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {transaction?.govtChargeAmount?.toFixed(
                                            2
                                        ) || 0.0}{" "}
                                        AED
                                    </td>{" "}
                                    <td className="p-3 whitespace-nowrap">
                                        {transaction?.totalAmount?.toFixed(2) ||
                                            0.0}{" "}
                                        AED
                                    </td>{" "}
                                    {cancellation && (
                                        <td className="p-3 whitespace-nowrap">
                                            {transaction?.cancellationChargeAmount?.toFixed(
                                                2
                                            ) || 0.0}{" "}
                                            AED
                                        </td>
                                    )}
                                    <td className="p-3 whitespace-nowrap">
                                        {transaction.status === "initated" ? (
                                            <div className="flex gap-2 ">
                                                {isLoading &&
                                                selectedTransaction._id ==
                                                    transaction._id ? (
                                                    <BtnLoader />
                                                ) : (
                                                    <button
                                                        className="h-[32px] min-w-[32px] px-[10px]"
                                                        onClick={() => {
                                                            handleApprove(
                                                                index,
                                                                "approved"
                                                            );
                                                        }}
                                                    >
                                                        <TiTick />
                                                    </button>
                                                )}
                                                <button
                                                    className="h-[32px] min-w-[32px] bg-red-500 px-[10px]"
                                                    onClick={() => {
                                                        handleApprove(
                                                            index,
                                                            "rejected"
                                                        );
                                                    }}
                                                >
                                                    <RiCloseCircleFill />
                                                </button>
                                            </div>
                                        ) : (
                                            transaction.status
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            {isModal && (
                <InventoryPurchaseModal
                    selectedTransaction={selectedTransaction}
                    setIsModal={setIsModal}
                />
            )}

            <div className="p-4">
                <Pagination
                    limit={filters?.limit}
                    skip={filters?.skip}
                    total={filters?.totalTransactions}
                    incOrDecSkip={(number) =>
                        setFilters((prev) => {
                            return {
                                ...prev,
                                skip: prev.skip + number,
                            };
                        })
                    }
                    updateSkip={(skip) =>
                        setFilters((prev) => {
                            return { ...prev, skip };
                        })
                    }
                />
            </div>
        </div>
    );
}
