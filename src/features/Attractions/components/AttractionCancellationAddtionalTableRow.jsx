import React, { useState } from "react";
import { formatDate } from "../../../utils";

export default function AttractionCancellationAddtionalTableRow({
    transaction,
    index,
    purchaseCancellation,
}) {
    return (
        <tr key={index} className="border-b border-tableBorderColor">
            <td className="p-3 capitalize">
                <span>{transaction?.type}</span>
            </td>{" "}
            <td className="p-3 capitalize">
                <span>{transaction?.transfer}</span>
            </td>
            <td className="p-3 capitalize">
                {transaction.type === "ticket" &&
                transaction.transfer === "without" ? (
                    <span className="bg-[#f3f6f9] py-1 px-2 text-sm rounded ml-1">
                        {transaction?.ticketIds
                            .map((tic) => tic.ticketNo)
                            .join(", ")}
                    </span>
                ) : transaction.transfer === "without" ? (
                    <span>{transaction.paxType}</span>
                ) : transaction.transfer === "shared" ? (
                    <span>shared</span>
                ) : (
                    <span>{transaction?.vehicleType?.name}</span>
                )}
            </td>
            <td className="p-3 whitespace-nowrap">
                {transaction.createdAt
                    ? formatDate(transaction.createdAt, true)
                    : "N/A"}
            </td>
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
