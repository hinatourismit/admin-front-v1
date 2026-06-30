import React from "react";
import { BiEditAlt } from "react-icons/bi";
import { BsEye } from "react-icons/bs";
import { Link } from "react-router-dom";
import { Pagination } from "../../../components";
import { formatDate } from "../../../utils";

function PaymentBookTable({ entries, filters, setFilters }) {
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Reference No </th>
                            <th className="font-[500] p-3">Debit </th>
                            <th className="font-[500] p-3">Credit </th>
                            <th className="font-[500] p-3">Date & Time</th>
                            <th className="font-[500] p-3">
                                Total Amount
                            </th>{" "}
                            <th className="font-[500] p-3">View</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {entries?.map((entry, index) => {
                            return (
                                <tr
                                    key={index}
                                    className="border-b border-tableBorderColor"
                                >
                                    {" "}
                                    <td className="p-3 capitalize">
                                        {entry?.referenceNo}
                                    </td>
                                    <td className="p-3 capitalize">
                                        <span>
                                            {entry?.debitChartAccountId?.name}
                                        </span>
                                    </td>
                                    <td className="p-3 capitalize">
                                        <span>
                                            {entry?.creditChartAccountId?.name}
                                        </span>
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {entry.date
                                            ? formatDate(entry.date, true)
                                            : "N/A"}
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {entry?.totalAmount?.toFixed(2) || 0.0}{" "}
                                        AED
                                    </td>{" "}
                                    <td>
                                        <div className="flex gap-[10px]">
                                            <Link to={`${entry?._id}/view`}>
                                                <button className="h-auto bg-transparent text-green-500 text-xl">
                                                    <BsEye />
                                                </button>
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            {/* {isModal && (
                <InventoryPurchaseModal
                    selectedTransaction={selectedTransaction}
                    setIsModal={setIsModal}
                />
            )} */}

            <div className="p-4">
                <Pagination
                    limit={filters?.limit}
                    skip={filters?.skip}
                    total={filters?.totalEntries}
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

export default PaymentBookTable;
