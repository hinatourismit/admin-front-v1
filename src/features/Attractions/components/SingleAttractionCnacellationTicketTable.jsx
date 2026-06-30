import React from "react";
import { FiDownload } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import axios from "../../../axios";
import { formatDate } from "../../../utils";

export default function SingleAttractionCnacellationTicketTable({
    ticket,
    handleCheckBoxChange,
    selectedTickets,
}) {
    console.log("ticket", ticket);
    return (
        <tr className="border-b border-tableBorderColor">
            <td
                className="p-3"
                // onMouseDown={() =>
                //     handleMouseDownOnTicketNumber({
                //         loggedFrom: "tickets-list",
                //     })
                // }
            >
                {ticket?.ticket?.ticketNo}
            </td>
            <td className="p-3">{ticket?.ticket?.lotNo}</td>
            <td className="p-3">{ticket?.ticket?.ticketFor}</td>
            <td className="p-3">
                {ticket?.validity
                    ? formatDate(ticket?.ticket?.validTill)
                    : "N/A"}
            </td>
            <td className="p-3">{ticket?.ticket?.status}</td>
            <td className="p-3">{ticket?.ticket?.ticketCost} AED</td>
            <td className="p-3">{ticket?.ticket?.vat} AED</td>
            <td>
                <input
                    type="checkbox"
                    name="isContractAvailable"
                    checked={
                        selectedTickets.some(
                            (tick) => ticket?.ticketId === tick?.ticketId
                        ) || false
                    }
                    onChange={(e) => {
                        handleCheckBoxChange(e, ticket);
                    }}
                    className="w-[17px] h-[17px]"
                    id="isContractAvailable"
                />
            </td>
        </tr>
    );
}
