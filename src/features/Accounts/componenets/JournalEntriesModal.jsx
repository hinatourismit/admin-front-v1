import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";
import axios from "../../../axios";
import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader, PageLoader } from "../../../components";
import { formatDate } from "../../../utils";
import { Link } from "react-router-dom";

export default function JournalEntriesModal({ setIsModal, ledger }) {
    const wrapperRef = useRef();
    const [transactions, setTransactions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const handleModalOpen = async (index) => {
        try {
            // const selectedTrans = ledgers.find((_, ind) => ind === index);
            setIsLoading(true);
            const res = await axios.get(
                `/account/chart/single/ledger/${ledger?.journalFolio}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );
            setTransactions(res.data);
            setIsLoading(false);
        } catch (e) {
            setIsLoading(false);
            console.log(e);
        }
    };

    useHandleClickOutside(wrapperRef, () => {
        setIsModal(false);
    });

    useEffect(() => {
        handleModalOpen();
    }, []);

    // const handleChange = (e) => {
    //     setData((prev) => {
    //         return { ...prev, [e.target.name]: e.target.value };
    //     });
    // };
    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const response = await axios.patch(
                `/account/inventory/status/${selectedTransaction._id}`,
                { payment: data.payment },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            setIsLoading(false);
        } catch (e) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again",
            );
            setIsLoading(false);
        }
    };
    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[1100px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Journal Entries </h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsModal(false)}
                        aria-label="Close modal"
                    >
                        <MdClose />
                    </button>
                </div>
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="p-4">
                        <form action="">
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        {" "}
                                        <th className="font-[500] p-3">
                                            Order
                                        </th>
                                        <th className="font-[500] p-3">
                                            Journal Book
                                        </th>
                                        <th className="font-[500] p-3">
                                            Particular
                                        </th>
                                        <th className="font-[500] p-3">
                                            Date & Time
                                        </th>
                                        <th className="font-[500] p-3">Dr</th>{" "}
                                        <th className="font-[500] p-3">Cr</th>{" "}
                                        <th className="font-[500] p-3">
                                            Total Amount
                                        </th>{" "}
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {transactions.map((transaction) => {
                                        return (
                                            <tr className="border-b border-tableBorderColor">
                                                {" "}
                                                {transaction.itemType ===
                                                "order" ? (
                                                    <td className="p-3 capitalize">
                                                        <Link
                                                            to={
                                                                transaction?.productType ===
                                                                "ext-visa"
                                                                    ? `/visa/external-orders/${transaction?.itemId}`
                                                                    : transaction?.productType ===
                                                                        "qtn-hotel"
                                                                      ? `/quotation/orders/hotel/${transaction?.itemId}`
                                                                      : transaction?.productType ===
                                                                          "hotel"
                                                                        ? `/hotels/reservation/${transaction?.itemId}`
                                                                        : transaction?.productType ===
                                                                            "attraction-api"
                                                                          ? `/attractions/orders/b2b-api/${transaction?.itemId}`
                                                                          : `/attractions/orders/b2b/${transaction?.itemId}`
                                                            }
                                                            className="text-blue-500 underline"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            {
                                                                transaction?.itemId
                                                            }
                                                        </Link>
                                                    </td>
                                                ) : (
                                                    <td>N/A</td>
                                                )}
                                                <td className="p-3 capitalize">
                                                    <span>
                                                        {transaction?.entryType}
                                                    </span>
                                                </td>
                                                <td className="p-3 capitalize">
                                                    {transaction
                                                        ?.chartOfAccountId
                                                        ?.name || "N/A"}
                                                </td>
                                                <td className="p-3 whitespace-nowrap">
                                                    {transaction.createdAt
                                                        ? formatDate(
                                                              transaction.createdAt,
                                                              true,
                                                          )
                                                        : "N/A"}
                                                </td>
                                                <td className="p-3 uppercase">
                                                    {" "}
                                                    {transaction?.drCr ===
                                                    "debit"
                                                        ? transaction?.totalAmount?.toFixed(
                                                              2,
                                                          )
                                                        : "-"}
                                                </td>{" "}
                                                <td className="p-3 uppercase">
                                                    {transaction?.drCr ===
                                                    "credit"
                                                        ? transaction?.totalAmount?.toFixed(
                                                              2,
                                                          )
                                                        : "-"}
                                                </td>{" "}
                                                <td className="p-3 whitespace-nowrap">
                                                    {transaction?.totalAmount?.toFixed(
                                                        2,
                                                    ) || 0.0}{" "}
                                                    AED
                                                </td>{" "}
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
