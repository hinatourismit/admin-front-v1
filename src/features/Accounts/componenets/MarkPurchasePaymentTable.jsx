import React, { useState } from "react";
import { BiCross } from "react-icons/bi";
import { RiCloseCircleFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "../../../axios";
import { PageLoader, Pagination } from "../../../components";
import { formatDate } from "../../../utils";
import LedgerPaymentInfoModal from "./LedgerPaymentInfoModal";
import InventoryPurchaseModal from "./InventoryPurchaseModal";
import JournalEntriesModal from "./JournalEntriesModal";

export default function MarkPurchasePaymentTable({
    type,
    transactions,
    selectedLedgers,
    setSelectedLedgers,
    filters,
    setFilters,
    setTransactions,
    isTableLoading,
    isMark = true,
}) {
    const [isModal, setIsModal] = useState(false);
    const [sellectedTransaction, setSelectedTransaction] = useState();
    return (
        <div>
            <div className="overflow-x-auto overflow-y-auto max-h-64 block">
                <table className="table-auto w-full">
                    {" "}
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Reference No</th>
                            <th className="font-[500] p-3">Product</th>
                            <th className="font-[500] p-3">Date & Time</th>
                            <th className="font-[500] p-3">Net Amount</th>
                            <th className="font-[500] p-3">Tax</th>
                            <th className="font-[500] p-3">Govt Charge </th>
                            <th className="font-[500] p-3">
                                Total Amount
                            </th>{" "}
                            <th className="font-[500] p-3">Status</th>
                            {isMark && <th className="font-[500] p-3">Mark</th>}
                        </tr>
                    </thead>
                    {isTableLoading ? (
                        <PageLoader />
                    ) : transactions?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Items Found
                            </span>
                        </div>
                    ) : (
                        <tbody className="text-sm ">
                            {" "}
                            {transactions?.map((transaction, index) => {
                                return (
                                    <tr
                                        key={index}
                                        className="border-b border-tableBorderColor"
                                        onClick={(e) => {
                                            setIsModal(true);
                                            setSelectedTransaction(transaction);
                                        }}
                                    >
                                        {" "}
                                        {type === "sales" ? (
                                            <td className="p-3 capitalize">
                                                <Link
                                                    to={
                                                        transaction.productType ===
                                                        "attraction"
                                                            ? `/attractions/orders/b2b/${transaction?.orderId}`
                                                            : transaction.productType ===
                                                              "hotel"
                                                            ? `/hotels/reservation/${transaction?.orderId}`
                                                            : ""
                                                    }
                                                    className="text-blue-500 underline"
                                                    target="_blank"
                                                    // rel="noopener noreferrer"
                                                >
                                                    {transaction?.referenceNo ||
                                                        "N/A"}
                                                </Link>
                                            </td>
                                        ) : (
                                            <td className="p-3 capitalize">
                                                <Link
                                                    to={
                                                        transaction.productType ===
                                                        "attraction"
                                                            ? `/accounts/inventory/purchase/single/${transaction?.purchaseEntryId}`
                                                            : transaction.productType ===
                                                              "hotel"
                                                            ? `/hotels/reservation/${transaction?.orderId}`
                                                            : ""
                                                    }
                                                    className="text-blue-500 underline"
                                                    target="_blank"
                                                    // rel="noopener noreferrer"
                                                >
                                                    {transaction?.referenceNo ||
                                                        "N/A"}
                                                </Link>
                                            </td>
                                        )}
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
                                            {transaction?.netAmount?.toFixed(
                                                2
                                            ) || 0.0}{" "}
                                            AED
                                        </td>
                                        <td className="p-3 whitespace-nowrap">
                                            {transaction?.vatAmount?.toFixed(
                                                2
                                            ) || 0.0}{" "}
                                            AED
                                        </td>
                                        <td className="p-3 whitespace-nowrap">
                                            {transaction?.govtChargeAmount?.toFixed(
                                                2
                                            ) || 0.0}{" "}
                                            AED
                                        </td>{" "}
                                        <td className="p-3 whitespace-nowrap">
                                            {transaction?.totalAmount?.toFixed(
                                                2
                                            ) || 0.0}{" "}
                                            AED
                                        </td>{" "}
                                        <td className="p-3 whitespace-nowrap">
                                            {transaction.clearanceStatus}
                                        </td>
                                        {isMark && (
                                            <td className="p-3 whitespace-nowrap">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedLedgers.includes(
                                                        transaction._id
                                                    )}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedLedgers(
                                                            (prev) => {
                                                                let findLedger =
                                                                    selectedLedgers.find(
                                                                        (
                                                                            ledger
                                                                        ) =>
                                                                            ledger.toString() ===
                                                                            transaction._id
                                                                    );

                                                                if (
                                                                    findLedger
                                                                ) {
                                                                    return selectedLedgers.filter(
                                                                        (
                                                                            ledger
                                                                        ) =>
                                                                            ledger.toString() !==
                                                                            transaction._id
                                                                    );
                                                                } else {
                                                                    return [
                                                                        ...prev,
                                                                        transaction._id,
                                                                    ];
                                                                }
                                                            }
                                                        );
                                                    }}
                                                />
                                            </td>
                                        )}
                                    </tr>
                                );
                            })}
                        </tbody>
                    )}
                </table>{" "}
                {isModal && (
                    <LedgerPaymentInfoModal
                        transaction={sellectedTransaction}
                        setIsModal={setIsModal}
                    />
                )}
            </div>

            {/* <div className="p-4">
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
            </div> */}
        </div>
    );
}
