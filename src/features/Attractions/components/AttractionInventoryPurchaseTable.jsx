import React, { useState } from "react";
import { BiCross } from "react-icons/bi";
import { RiCloseCircleFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import { useSelector } from "react-redux";
import axios from "../../../axios";
import { Pagination } from "../../../components";
import { formatDate } from "../../../utils";
import UploadTicketModal from "./UploadTicketModal";
// import InventoryPurchaseModal from "./InventoryPurchaseModal";
import AttractionInventoryPurchaseRow from "./AttractionInventoryPurchaseRow";
export default function AttractionInventoryPurchaseTable({
    transactions,
    filters,
    setFilters,
    setTransactions,
}) {
    const [isUploadTicketModalOpen, setIsUploadTicketModalOpen] =
        useState(false);

    const { jwtToken } = useSelector((state) => state.admin);

    const handleApprove = async (index, status) => {
        const selectedTrans = transactions.find((_, ind) => ind === index);

        const response = await axios.patch(
            `/account/inventory/status/${selectedTrans._id}`,
            { status },
            {
                headers: { Authorization: `Bearer ${jwtToken}` },
            }
        );

        setTransactions((prev) => {
            return prev.map((transaction, i) =>
                i === index ? { ...transaction, status: status } : transaction
            );
        });
    };
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            {" "}
                            <th className="font-[500] p-3">Reference No</th>
                            <th className="font-[500] p-3">Vendor</th>
                            <th className="font-[500] p-3">Product Type</th>
                            <th className="font-[500] p-3">Product</th>
                            <th className="font-[500] p-3">Quantity</th>
                            <th className="font-[500] p-3">Date & Time</th>
                            <th className="font-[500] p-3">Net Amount</th>
                            <th className="font-[500] p-3">Tax</th>
                            <th className="font-[500] p-3">Govt Charge </th>
                            <th className="font-[500] p-3">
                                Total Amount
                            </th>{" "}
                            <th className="font-[500] p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {transactions?.map((transaction, index) => {
                            return (
                                <AttractionInventoryPurchaseRow
                                    key={index}
                                    index={index}
                                    transaction={transaction}
                                />
                            );
                        })}
                    </tbody>
                </table>
            </div>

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
