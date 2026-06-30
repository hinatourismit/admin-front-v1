import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";
import { formatDate } from "../../../utils";
import axios from "../../../axios";
import { PageLoader } from "../../../components";

export default function LedgerPaymentInfoModal({ setIsModal, transaction }) {
    const wrapperRef = useRef();
    const [ledgerTransactions, setLedgerTranscations] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);
    const [data, setData] = useState({
        balance: 0,
        totalPaid: 0,
        totalAmount: 0,
    });

    const fetchLedgers = async () => {
        try {
            setIsLoading(true);
            setError("");

            const response = await axios.get(
                `/account/purchase-payment/ledger/${transaction._id}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setLedgerTranscations(response.data);

            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const calculateTotal = async () => {
        try {
            let totalPaid = 0;

            await ledgerTransactions?.info
                ?.filter(
                    (payment) =>
                        payment.clearanceStatus === "pending" ||
                        payment.clearanceStatus === "cleared"
                )
                ?.forEach((tra) => {
                    totalPaid += tra.amount;
                });

            let balance = transaction.totalAmount - totalPaid;
            let totalAmount = transaction.totalAmount;

            setData({
                balance,
                totalPaid,
                totalAmount,
            });
        } catch (err) {
            console.error("Error calculating total:", err); // Log the error for debugging
        }
    };

    useEffect(() => {
        calculateTotal();
    }, [ledgerTransactions]);

    useEffect(() => {
        fetchLedgers();
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[800px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Ledger Payment Info </h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={(e) => setIsModal(false)}
                    >
                        <MdClose />
                    </button>
                </div>{" "}
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="p-4">
                        {" "}
                        <div>
                            <span className="text-md font-semibold text-gray-700">
                                Payment Status :
                                <span className="text-green-500 pl-3">
                                    {ledgerTransactions?.paymentStatus}
                                </span>
                            </span>
                        </div>{" "}
                        <div>
                            <span className="text-md font-semibold text-gray-700">
                                Clearance Status :
                                <span className="text-green-500  pl-3">
                                    {ledgerTransactions?.clearanceStatus}
                                </span>
                            </span>
                        </div>{" "}
                        <h2 className="font-medium mt-2">
                            {" "}
                            Payment Calculation{" "}
                        </h2>
                        <hr />
                        <div className="pr-10">
                            <table className="min-w-full table-auto">
                                <tbody>
                                    <tr className="">
                                        <td className="text-md font-semibold text-gray-700 pl-3">
                                            <span className="text-blue-500">
                                                Total Amount
                                            </span>
                                        </td>
                                        <td className="font-medium text-black">
                                            {data?.totalAmount}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-md font-semibold text-gray-700 pl-3">
                                            <span className="text-blue-500">
                                                Total Paid
                                            </span>
                                        </td>
                                        <td className="font-medium text-black">
                                            {data?.totalPaid}
                                        </td>
                                    </tr>
                                    <tr className="border-t">
                                        <td className="text-md font-semibold text-gray-700 pl-3">
                                            <span className="text-green-500">
                                                Balance
                                            </span>
                                        </td>
                                        <td className="font-medium text-black">
                                            {data?.balance}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <table className="w-full mt-5">
                            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                <tr>
                                    {" "}
                                    <th className="font-[500] p-3">
                                        {" "}
                                        Payemnt Status
                                    </th>
                                    <th className="font-[500] p-3">
                                        {" "}
                                        Clearance Status
                                    </th>
                                    <th className="font-[500] p-3">
                                        Date & Time
                                    </th>
                                    <th className="font-[500] p-3">Amount</th>{" "}
                                </tr>
                            </thead>

                            <tbody className="text-sm">
                                {ledgerTransactions.info?.map((transaction) => {
                                    return (
                                        <tr className="border-b border-tableBorderColor">
                                            {" "}
                                            <td className="p-3 capitalize">
                                                <span>
                                                    {transaction?.paymentStatus}
                                                </span>
                                            </td>{" "}
                                            <td className="p-3 capitalize">
                                                <span>
                                                    {
                                                        transaction?.clearanceStatus
                                                    }
                                                </span>
                                            </td>
                                            <td className="p-3 whitespace-nowrap">
                                                {transaction?.createdAt
                                                    ? formatDate(
                                                          transaction?.createdAt,
                                                          true
                                                      )
                                                    : "N/A"}
                                            </td>
                                            <td className="p-3 whitespace-nowrap">
                                                {transaction?.amount?.toFixed(
                                                    2
                                                ) || 0.0}{" "}
                                                AED
                                            </td>{" "}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
