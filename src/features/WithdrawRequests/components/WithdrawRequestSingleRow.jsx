import React, { useState } from "react";
import { AiFillEye } from "react-icons/ai";
import { FiCheck } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import axios from "../../../axios";
import { config } from "../../../constants";

import { formatDate } from "../../../utils";
import AddApproveWalletWithdrawModal from "./WithdrawAcceptModal";
import AddCancelWalletWithdrawModal from "./WithdrawCancelModal";
import WithdrawRequestDetailsModal from "./WithdrawDetailsModal";

export default function WithdrawRequestSingleRow({
    request,
    banks,
    updateWithDrawRequestStatus,
}) {
    const [isWithdrawDetailsModalOpen, setWithdrawDetailsModalOpen] =
        useState(false);
    // const [status, setStatus] = useState(request.status);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isStatusLoading, setIsStatusLoading] = useState(false);

    const handleDepositRequestApprove = async () => {
        try {
            const isConfirm = window.confirm(
                "Are you sure to approve this deposit request?"
            );
            if (isConfirm) {
                setIsStatusLoading(true);

                const response = await axios.patch(
                    `/wallets/b2b/withdraw-request/${request?._id}/approve`,
                    {},
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );

                const { requestId, status } = response.data;
                updateWithDrawRequestStatus(request?._id, status);
                setIsStatusLoading(false);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const handleDepositRequestCancel = async () => {
        try {
            const isConfirm = window.confirm(
                "Are you sure to cancel this deposit request?"
            );
            if (isConfirm) {
                setIsStatusLoading(true);

                const response = await axios.patch(
                    `/wallets/b2b/withdraw-request/${request?._id}/cancel`,
                    {},
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );

                const { requestId, status } = response.data;
                updateWithDrawRequestStatus(request?._id, status);
                setIsStatusLoading(false);
            }
        } catch (err) {
            console.log(err);
        }
    };
    const handleApprove = () => {
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsCancelModalOpen(true);
    };

    return (
        <>
            <tr className="border-b border-tableBorderColor">
                <td className="p-3">
                    {request.b2bWalletWithdrawRefNo || "N/A"}
                </td>
                <td className="p-3 whitespace-nowrap capitalize">
                    {request.resellerId?.companyName} (
                    {request?.resellerId?.agentCode})
                </td>
                <td className="p-3 ">{request?.withdrawAmount} AED</td>
                <td className="p-3">{formatDate(request?.createdAt, true)}</td>
                <td className="p-3 ">{request?.note} </td>

                <td className="p-3">
                    {request?.image ? (
                        <a
                            href={config.SERVER_URL + request.image}
                            className="underline text-blue-500 font-medium"
                            target="_blank"
                        >
                            view
                        </a>
                    ) : (
                        "N/A"
                    )}
                    {/* <div className="">
                        <button
                            className="h-auto bg-transparent text-gray-500 text-lg"
                            onClick={() => setWithdrawDetailsModalOpen(true)}
                        >
                            <AiFillEye />
                        </button>
                        {isWithdrawDetailsModalOpen && (
                            <WithdrawRequestDetailsModal
                                request={request}
                                setWithdrawDetailsModalOpen={
                                    setWithdrawDetailsModalOpen
                                }
                            />
                        )}
                    </div> */}
                </td>
                <td className="p-3">
                    {request?.status === "pending" ? (
                        <div className="flex items-center gap-[10px]">
                            <button
                                className="h-[35px] w-[35px] bg-green-500 flex items-center justify-center text-xl"
                                onClick={handleDepositRequestApprove}
                            >
                                <FiCheck />
                            </button>
                            <button
                                className="h-[35px] w-[35px] bg-red-500 flex items-center justify-center text-xl"
                                onClick={handleDepositRequestCancel}
                            >
                                <MdClose />
                            </button>
                        </div>
                    ) : (
                        <div>
                            <span
                                className={
                                    "text-[12px] capitalize px-3 rounded py-[2px] font-medium " +
                                    (request?.status === "failed"
                                        ? "bg-[#f065481A] text-[#f06548]"
                                        : request?.status === "completed"
                                        ? "text-[#0ab39c] bg-[#0ab39c1A]"
                                        : "bg-[#f7b84b1A] text-[#f7b84b]")
                                }
                            >
                                {request.status}
                            </span>
                        </div>
                    )}
                </td>
            </tr>
            {isModalOpen ? (
                <AddApproveWalletWithdrawModal
                    setStatus={setStatus}
                    resellerId={request._id}
                    setIsModalOpen={setIsModalOpen}
                    banks={banks}
                    paymentProcessor={request.paymentProcessor}
                />
            ) : null}

            {isCancelModalOpen ? (
                <AddCancelWalletWithdrawModal
                    setStatus={setStatus}
                    resellerId={request._id}
                    setIsModalOpen={setIsCancelModalOpen}
                    paymentProcessor={request.paymentProcessor}
                />
            ) : null}
        </>
    );
}
