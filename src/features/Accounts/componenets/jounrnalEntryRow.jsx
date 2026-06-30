import React, { useState } from "react";
import { formatDate } from "../../../utils";
import JournalEntriesModal from "./JournalEntriesModal";
import { BsEye } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

function JounrnalEntryRow({ ledger, index }) {
    const [isModal, setIsModal] = useState(false);
    const [transactions, setTransactions] = useState([]);

    const navigate = useNavigate();

    return (
        <>
            <tr
                key={index}
                onClick={() => navigate(`/accounts/chart/ledger/${ledger._id}`)}
                className="border-b border-tableBorderColor cursor-pointer"
            >
                <td className="p-3 ">{formatDate(ledger?.date)}</td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.chartOfAccountId?.name}
                </td>{" "}
                <td className="p-3 uppercase"> {ledger?.narration}</td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.netAmount.toFixed(2)}
                </td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.vatAmount.toFixed(2)}
                </td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.govtChargeAmount.toFixed(2)}
                </td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.drCr === "debit"
                        ? ledger?.totalAmount.toFixed(2)
                        : "-"}
                </td>{" "}
                <td className="p-3 uppercase">
                    {ledger?.drCr === "credit"
                        ? ledger?.totalAmount.toFixed(2)
                        : "-"}
                </td>{" "}
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.runningBalance?.toFixed(2)}
                </td>{" "}
                <td className="p-3 uppercase">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsModal(true);
                        }}
                        className="h-auto bg-transparent text-green-500 text-xl"
                    >
                        <BsEye />
                    </button>
                </td>{" "}
            </tr>{" "}
            {isModal && (
                <JournalEntriesModal
                    transactions={transactions}
                    setIsModal={setIsModal}
                    ledger={ledger}
                />
            )}
        </>
    );
}

export default JounrnalEntryRow;
