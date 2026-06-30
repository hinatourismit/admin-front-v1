import React, { useState } from "react";
import { formatDate } from "../../../utils";
import AttractionSingleAccountDetailsModal from "./AttractionSingleAccountDetailsModal";

export default function SingleAttractionSupportingTableRow({
    transaction,
    index,
    transferType,
    bookingType,
}) {
    return (
        <tr
            onClick={() => setIsModal(true)}
            key={index}
            className="border-b border-tableBorderColor"
        >
            {transferType === "without" && bookingType === "booking" && (
                <td className="p-3 whitespace-nowrap">
                    {transaction?.paxType}
                </td>
            )}
            {transferType === "without" && bookingType === "ticket" && (
                <td className="p-3 whitespace-nowrap">
                    {transaction?.ticketId?.ticketNo}
                </td>
            )}
            {transferType === "private" && (
                <td className="p-3 whitespace-nowrap">
                    {transaction?.vehicleType?.name}
                </td>
            )}
            {transferType === "shared" && (
                <td className="p-3 whitespace-nowrap">Shared</td>
            )}
            <td className="p-3 capitalize">{transaction?.quantity || "N/A"}</td>{" "}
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
        </tr>
    );
}
