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
import InventoryPurchaseRow from "./InventoryPurchaseRow";

export default function InventoryPurchaseTable({
    transactions,
    filters,
    setFilters,
    setTransactions,
    cancellation = false,
}) {
    const [isModal, setIsModal] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState({});
    const [error, setError] = useState("");

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Reference No</th>
                            <th className="font-[500] p-3">Vendor</th>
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
                                <InventoryPurchaseRow
                                    transaction={transaction}
                                    index={index}
                                    setTransactions={setTransactions}
                                    transactions={transactions}
                                    cancellation={cancellation}
                                />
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
                    total={filters?.totalVendorPurchases}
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
            {error && (
                <span className="text-sm text-red-500 block mt-4">{error}</span>
            )}
        </div>
    );
}
