import React, { useState } from "react";
import { formatDate } from "../../../utils";
import AttractionSingleAccountDetailsModal from "./AttractionSingleAccountDetailsModal";

export default function SingleAccountDetailsTableRow({
    transaction,
    index,
    productType,
    page,
}) {
    const [isModal, setIsModal] = useState(false);
    console.log(isModal, "modal");
    return (
        <>
            <tr
                onClick={() => setIsModal(true)}
                key={index}
                className="border-b border-tableBorderColor"
            >
                <td className="p-3 whitespace-nowrap">
                    {transaction?.transferType}
                </td>{" "}
                <td className="p-3 whitespace-nowrap">
                    {transaction?.bookingType}
                </td>{" "}
                <td className="p-3 whitespace-nowrap">
                    {transaction.createdAt
                        ? formatDate(transaction.createdAt, true)
                        : "N/A"}
                </td>
                <td className="p-3 capitalize">
                    {transaction?.quantity || "N/A"}
                </td>{" "}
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
            {isModal && (
                <AttractionSingleAccountDetailsModal
                    transactionId={transaction._id}
                    setIsModal={setIsModal}
                    page={page}
                />
            )}
        </>
    );
}
