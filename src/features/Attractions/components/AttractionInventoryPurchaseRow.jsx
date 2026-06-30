import React, { useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../../../utils";
import UploadTicketModal from "./UploadTicketModal";

export default function AttractionInventoryPurchaseRow({ transaction, index }) {
    const [isUploadTicketModalOpen, setIsUploadTicketModalOpen] =
        useState(false);
    const [tickets, addTickets] = useState();
    return (
        <tr key={index} className="border-b border-tableBorderColor">
            <td className="p-3 capitalize">
                {transaction?.referenceNo || "N/A"}
            </td>{" "}
            <td className="p-3 capitalize">
                <span>
                    {transaction?.vendorId?.name} (
                    {transaction?.vendorId?.vendorCode})
                </span>
            </td>
            <td className="p-3 capitalize">
                {transaction?.productType || "N/A"}
            </td>{" "}
            <td className="p-3 capitalize">
                <span>
                    {transaction?.activity?.name} (
                    {transaction?.attraction?.title})
                </span>
            </td>
            <td className="p-3 capitalize">{transaction?.quantity || "N/A"}</td>{" "}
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
            <td className="p-3 whitespace-nowrap">
                <div className="flex gap-2 ">
                    <button
                        className="h-[32px] min-w-[32px] px-[10px]"
                        onClick={() => setIsUploadTicketModalOpen(true)}
                    >
                        Upload Ticket
                    </button>{" "}
                    {isUploadTicketModalOpen && (
                        <UploadTicketModal
                            activityId={transaction?.activity?._id}
                            attractionId={transaction?.attraction?._id}
                            isNavigation={false}
                            setIsUploadTicketModalOpen={
                                setIsUploadTicketModalOpen
                            }
                            activityName={transaction?.activity?.name}
                            purchaseOrderId={transaction._id}
                            addTickets={addTickets}
                        />
                    )}
                </div>
            </td>{" "}
        </tr>
    );
}
