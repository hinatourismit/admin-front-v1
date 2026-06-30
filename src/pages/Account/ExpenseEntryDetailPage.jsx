import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageLoader, SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import MarkPurchasePaymentTable from "../../features/Accounts/componenets/MarkPurchasePaymentTable";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { formatDate } from "../../utils";
import { config } from "../../constants";

function ExpenseEntryDetailPage() {
    const [data, setData] = useState({
        date: "",
        debitChartAccounts: [],
        creditChartAccount: null,
        totalAmount: 0,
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
    const [downloading, setDownloading] = useState(false);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [error, setError] = useState("");
    const [chartOfAccountsDebit, setChartOfAccountsDebit] = useState([]);
    const [chartOfAccountsCredit, setChartOfAccountsCredit] = useState([]);
    const [ledger, setLedger] = useState([]);
    const [selectedLedgers, setSelectedLedgers] = useState([]);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setButtonLoading(true);
            setError("");
            const res = await axios.patch(
                `/account/expense-entry/status/${id}`,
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
            const res = await axios.get(`/account/expense-entry/single/${id}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });

            setData(res.data);
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchLedgerData();
    }, [data.clearanceStatus]);

    console.log(data, "data");

    const handleDownload = async () => {
        setDownloading(true);
        try {
            const response = await axios.get(
                `/account/expense-entry/${id}/invoice`,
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

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Expense Entry Details
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/accounts/manual-payment"
                        className="text-textColor"
                    >
                        Expense Entry
                    </Link>
                    <span>{">"} </span>
                    <span>Details</span>
                </div>
            </div>
            <div className="p-6">
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="bg-white rounded p-6 shadow-sm">
                        {/* Title */}
                        <h1 className="font-semibold flex items-center gap-2 text-[15px] mb-2">
                            <BsFillArrowRightCircleFill />
                            Expense Entry Details
                        </h1>

                        {/* Basic Info */}
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label>Ref No *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.referenceNo || "—"}
                                </span>
                            </div>
                            <div>
                                <label>Date *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {formatDate(data?.date)}
                                </span>
                            </div>

                            {/* Download Invoice */}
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

                        <div className="grid grid-cols-3 gap-4 my-5">
                            <div>
                                <label>Expense Account *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {
                                        data?.debitChartAccounts[0]
                                            ?.chartAccountId?.name
                                    }
                                </span>
                            </div>
                            <div>
                                <label>Paid Through Account *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {
                                        data?.creditChartAccount?.chartAccountId
                                            ?.name
                                    }
                                </span>
                            </div>
                        </div>

                        {/* VAT Info */}
                        <div className="grid grid-cols-3 gap-4 my-5">
                            <div>
                                <label>VAT Inclusive *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.isVatInclusive ? "Yes" : "No"}
                                </span>
                            </div>
                            <div>
                                <label>VAT % *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.vat || "—"}
                                </span>
                            </div>
                        </div>

                        {/* Status Section */}
                        <h1 className="font-semibold flex items-center gap-2 text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Status
                        </h1>

                        <div className="grid grid-cols-3 gap-4">
                            {data?.clearanceStatus === "pending" ? (
                                <div>
                                    <label>Clearance Status *</label>
                                    <div className="flex gap-6 items-center mt-1">
                                        <SelectDropdown
                                            data={clearanceStatus}
                                            valueName={"name"}
                                            displayName={"name"}
                                            placeholder={"clearanceStatus"}
                                            selectedData={data?.changedStatus}
                                            setSelectedData={(val) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        ["changedStatus"]: val,
                                                    };
                                                });
                                            }}
                                        />{" "}
                                        <button
                                            className="w-[120px] bg-green-600 text-white px-4 py-1 rounded"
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
                            ) : (
                                <div>
                                    <label>Clearance Status</label>
                                    <span className="block text-sm text-grayColor mt-1">
                                        {data?.clearanceStatus}
                                    </span>
                                </div>
                            )}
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

export default ExpenseEntryDetailPage;
