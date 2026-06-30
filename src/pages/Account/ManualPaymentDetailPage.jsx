import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageLoader, SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import MarkPurchasePaymentTable from "../../features/Accounts/componenets/MarkPurchasePaymentTable";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { formatDate } from "../../utils";

function ManualPaymentDetailPage() {
    const [data, setData] = useState({
        type: "purchase",
        date: "",
        accounts: [],
        comments: "",
        clearanceStatus: "",
        changedStatus: "",
        invoicePath: "",
        referenceNo: "",
    });

    const [clearanceStatus, setClearanceStatus] = useState([
        {
            name: "cleared",
        },
        {
            name: "not-cleared",
        },
    ]);

    const { id } = useParams();

    const [isLoading, setIsLoading] = useState(false);
    const [isTableLoading, setIsTableLoading] = useState(false);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [error, setError] = useState("");
    const [chartOfAccountsDebit, setChartOfAccountsDebit] = useState([]);
    const [chartOfAccountsCredit, setChartOfAccountsCredit] = useState([]);
    const [ledger, setLedger] = useState([]);
    const [selectedLedgers, setSelectedLedgers] = useState([]);
    const [downloading, setDownloading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setButtonLoading(true);
            setError("");
            const res = await axios.patch(
                `/account/manual-payment/status/${id}`,
                {
                    clearanceStatus: data?.changedStatus,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setData((prev) => ({
                ...prev,
                clearanceStatus: data?.changedStatus,
            }));

            setButtonLoading(false);
        } catch (error) {
            console.log(error);
            setButtonLoading(false);
            setError(error.response.data.error || "somthing went wrong");
        }
    };

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchLedgerData = async () => {
        try {
            setIsLoading(true);
            setError("");
            const res = await axios.get(
                `/account/manual-payment/single/${id}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            const {
                type,
                date,
                debitChartAccountId,
                creditChartAccountId,
                totalAmount,
                accounts,
                comments,
                selectedLedgers,
                clearanceStatus,
                invoicePath,
                referenceNo,
            } = res.data;
            setData({
                type,
                date,
                accounts,
                comments,
                clearanceStatus,
                invoicePath,
                referenceNo,
            });
            setLedger(selectedLedgers || []);
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDownload = async () => {
        setDownloading(true);
        try {
            const response = await axios.get(
                `/account/manual-payment/${id}/invoice`,
                {
                    headers: {
                        Authorization: `Bearer ${jwtToken}`, // Replace with actual token from context/localStorage
                    },
                    responseType: "blob",
                }
            );

            const blob = response.data;

            // Create a temporary URL for the Blob
            const url = window.URL.createObjectURL(blob);

            // Create a temporary anchor element to trigger the download
            const link = document.createElement("a");
            link.href = url;
            // Set the suggested download filename. Use originalName if available, else fileName.
            link.setAttribute("download", data?.referenceNo); // Set the suggested download filename
            document.body.appendChild(link); // Append to body (necessary for Firefox)
            link.click(); // Programmatically click the link to trigger download

            // Clean up the temporary URL and link
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            setDownloading(false);
        } catch (error) {
            setDownloading(false);

            console.error("Error downloading invoice:", error);
        }
    };

    useEffect(() => {
        fetchLedgerData();
    }, [data.clearanceStatus]);

    console.log(data, "data");

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">Manual Entry Details</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/accounts/manual-payment"
                        className="text-textColor"
                    >
                        Manual Entry
                    </Link>
                    <span>{">"} </span>
                    <span>Add</span>
                </div>
            </div>
            <div className="p-6">
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="bg-white rounded p-6 shadow-sm">
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] mb-2">
                            <BsFillArrowRightCircleFill />
                            Manual Entry Details
                        </h1>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label htmlFor="">Comments * </label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.comments}
                                </span>
                            </div>
                            <div>
                                <label htmlFor="">Date * </label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {formatDate(data?.date)}
                                </span>
                            </div>
                            <div>
                                <label>Invoice</label>
                                {data?.invoicePath ? (
                                    <>
                                        {" "}
                                        {downloading ? (
                                            <svg
                                                className="animate-spin h-4 w-4 text-blue-500"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                    fill="none"
                                                />
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4l5-5-5-5v4a10 10 0 00-10 10h4z"
                                                />
                                            </svg>
                                        ) : (
                                            <div
                                                onClick={handleDownload}
                                                className="text-sm text-blue-600 hover:cursor-pointer"
                                            >
                                                Download File
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>_</>
                                )}
                            </div>
                        </div>

                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Status
                        </h1>
                        <div className="grid grid-cols-3 gap-4">
                            {data?.clearanceStatus === "pending" ? (
                                <>
                                    <div>
                                        <div>
                                            <label htmlFor="">
                                                {" "}
                                                Clerance Status *
                                            </label>
                                            <div className="flex gap-10">
                                                <SelectDropdown
                                                    data={clearanceStatus}
                                                    valueName={"name"}
                                                    displayName={"name"}
                                                    placeholder={
                                                        "clearanceStatus"
                                                    }
                                                    selectedData={
                                                        data?.changedStatus
                                                    }
                                                    setSelectedData={(val) => {
                                                        setData((prev) => {
                                                            return {
                                                                ...prev,
                                                                ["changedStatus"]:
                                                                    val,
                                                            };
                                                        });
                                                    }}
                                                />{" "}
                                                <button
                                                    className="w-[120px] bg-green-600"
                                                    onClick={handleSubmit}
                                                >
                                                    {buttonLoading ? (
                                                        <BtnLoader />
                                                    ) : (
                                                        "Apply"
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                        <> </>
                                    </div>
                                </>
                            ) : (
                                data?.clearanceStatus
                            )}
                        </div>

                        {/* <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Ledgers
                        </h1>

                        <div className="pt-5">
                            <MarkPurchasePaymentTable
                                transactions={ledger}
                                setTransactions={setLedger}
                                selectedLedgers={selectedLedgers}
                                setSelectedLedgers={setSelectedLedgers}
                                isTableLoading={isTableLoading}
                                isMark={false}
                                type={"sales"}
                            />
                        </div> */}

                        <div className="overflow-x-auto mt-4">
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                    <tr>
                                        <th className="font-[500] p-2 border">
                                            Account
                                        </th>
                                        <th className="font-[500] p-2 border">
                                            Comments
                                        </th>
                                        <th className="font-[500] p-2 border">
                                            Debit
                                        </th>
                                        <th className="font-[500] p-2 border">
                                            Credit
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {data?.accounts.map((data, index) => (
                                        <tr
                                            key={index}
                                            className="border-b border-tableBorderColor"
                                        >
                                            <td className="p-2 border w-[180px] min-w-[180px]">
                                                <input
                                                    type="text"
                                                    name="comments"
                                                    value={
                                                        data.chartAccountId
                                                            ?.name || ""
                                                    }
                                                    className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                    disabled
                                                />
                                            </td>
                                            <td className="border min-w-[100px]">
                                                <input
                                                    type="text"
                                                    name="comments"
                                                    value={data.comments || ""}
                                                    className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                    disabled
                                                />
                                            </td>
                                            <td className="border min-w-[100px]">
                                                <input
                                                    type="number"
                                                    name="debit"
                                                    value={
                                                        data.drCr === "debit"
                                                            ? data.totalAmount
                                                            : 0
                                                    }
                                                    className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                    disabled
                                                />
                                            </td>
                                            <td className="border min-w-[100px]">
                                                <input
                                                    type="number"
                                                    name="credit"
                                                    value={
                                                        data.drCr === "credit"
                                                            ? data.totalAmount
                                                            : 0
                                                    }
                                                    className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                    disabled
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
                {error && (
                    <span className="text-sm block text-red-500 mt-2">
                        {error}
                    </span>
                )}
            </div>
        </div>
    );
}

export default ManualPaymentDetailPage;
