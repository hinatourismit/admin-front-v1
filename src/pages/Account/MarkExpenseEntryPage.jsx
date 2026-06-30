import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { BsFillArrowRightCircleFill } from "react-icons/bs";

const isEditPermission = true;

export default function MarkExpenseEntryPage() {
    const [data, setData] = useState({
        date: "",
        totalAmount: "",
        debitChartAccounts: [],
        creditChartAccount: null,
        isVatInclusive: true,
        vat: 5,
        clearanceStatus: "cleared",
    });

    const [invoiceFile, setInvoiceFile] = useState(null);

    console.log(data, "[DATA]");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [chartOfAccountsDebit, setChartOfAccountsDebit] = useState([]);
    const [chartOfAccountsCredit, setChartOfAccountsCredit] = useState([]);
    const [clearanceStatus, setClearanceStatus] = useState([
        {
            name: "cleared",
        },
        {
            name: "pending",
        },
    ]);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        // Handle checkboxes (boolean fields)
        if (type === "checkbox") {
            setData((prev) => ({
                ...prev,
                [name]: checked,
            }));
        }
        // Handle number inputs
        else if (type === "number") {
            setData((prev) => ({
                ...prev,
                [name]: value === "" ? "" : parseFloat(value),
            }));
        }
        // Handle date and text inputs
        else {
            setData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchChartOfAccounts = async () => {
        try {
            const res = await axios.get(`/account/chart/all`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });

            setChartOfAccountsCredit(res?.data?.chartAccounts);

            setChartOfAccountsDebit(res?.data?.chartAccounts);
        } catch (error) {
            console.log(error);
        }
    };

    const handleInvoiceUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInvoiceFile(file);
        }
    };

    // const fetchBankChartOfAccounts = async () => {
    //     try {
    //         const res = await axios.get(
    //             `/account/chart/all/nature/list?nature=${"BANK"}`,
    //             {
    //                 headers: { Authorization: `Bearer ${jwtToken}` },
    //             }
    //         );

    //         setChartOfAccountsDebit(res?.data);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };

    console.log(data, "[DATA]");

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setError("");
            if (
                invoiceFile &&
                (invoiceFile.size > 2 * 1024 * 1024 ||
                    !["image/", "application/pdf"].some((t) =>
                        invoiceFile.type.startsWith(t)
                    ))
            ) {
                setError("Only PDF or image files under 2MB are allowed.");
                return;
            }

            const formData = new FormData();

            // Append normal fields
            Object.entries(data).forEach(([key, value]) => {
                if (value != null && value !== "") {
                    // Convert objects/arrays to string if needed
                    if (Array.isArray(value) || typeof value === "object") {
                        formData.append(key, JSON.stringify(value));
                    } else {
                        formData.append(key, value);
                    }
                }
            });
            // Append file if exists
            if (invoiceFile) {
                formData.append("invoice", invoiceFile);
            }

            setIsLoading(true);
            await axios.post(`/account/expense-entry/add`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${jwtToken}`,
                },
            });

            setData((prev) => ({ ...prev, reload: !prev.reload }));

            setIsLoading(false);

            navigate("/accounts/expense-entry");
        } catch (error) {
            console.log(error);
            setIsLoading(false);

            setError(error.response.data.error || "somthing went wrong");
        }
    };

    useEffect(() => {
        fetchChartOfAccounts();
        // fetchBankChartOfAccounts();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Mark Expense Entry Page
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
                    <span>Add</span>
                </div>
            </div>
            {/* <div>
                                <label htmlFor="">Debit Accounts *</label>
                                <SelectDropdown
                                    data={chartOfAccountsDebit}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Accounts"}
                                    selectedData={data.debitChartAccountId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["debitChartAccountId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>{" "} */}
            {/* <div>
                                <label htmlFor="">Credit Accounts *</label>
                                <SelectDropdown
                                    data={chartOfAccountsCredit}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Accounts"}
                                    selectedData={data.creditChartAccountId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["creditChartAccountId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div> */}
            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    <form onSubmit={handleSubmit}>
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] mb-2">
                            <BsFillArrowRightCircleFill /> Payment Details
                        </h1>
                        <div className="space-y-4">
                            {/* Date Row */}
                            <div className="flex items-center gap-4 mr-10">
                                <label className="w-56">Date:</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={data?.date || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Status Row */}
                            <div className="flex items-center gap-4 mr-10">
                                <label className="w-56">Status *</label>
                                <div className="w-full">
                                    {" "}
                                    <SelectDropdown
                                        data={clearanceStatus}
                                        valueName="name"
                                        displayName="name"
                                        placeholder="Clearance Status"
                                        selectedData={data?.clearanceStatus}
                                        setSelectedData={(val) => {
                                            setData((prev) => ({
                                                ...prev,
                                                clearanceStatus: val,
                                            }));
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Expense Account Row */}
                            <div className="flex items-center gap-4 mr-10">
                                <label className="w-56">Expense Account:</label>
                                <div className="w-full">
                                    {" "}
                                    <SelectDropdown
                                        data={chartOfAccountsCredit}
                                        valueName="_id"
                                        displayName="name"
                                        placeholder="Select an Account"
                                        selectedData={
                                            data?.debitChartAccounts[0]
                                                ?.chartAccountId
                                        }
                                        setSelectedData={(val) => {
                                            setData((prev) => ({
                                                ...prev,
                                                debitChartAccounts: [
                                                    { chartAccountId: val },
                                                ],
                                            }));
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Paid Through Row */}
                            <div className="flex items-center gap-4 mr-10">
                                <label className="w-56">Paid Through:</label>
                                <div className="w-full">
                                    <SelectDropdown
                                        data={chartOfAccountsCredit}
                                        valueName="_id"
                                        displayName="name"
                                        placeholder="Select an Account"
                                        selectedData={
                                            data?.creditChartAccount
                                                ?.chartAccountId
                                        }
                                        setSelectedData={(val) => {
                                            setData((prev) => ({
                                                ...prev,
                                                creditChartAccount: {
                                                    chartAccountId: val,
                                                },
                                            }));
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Amount Row */}
                            <div className="flex items-center gap-4 mr-10">
                                <label className="w-56">Amount:</label>
                                <input
                                    type="number"
                                    name="totalAmount"
                                    placeholder="Enter Amount"
                                    value={data?.totalAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* VAT Section */}
                            <div className="flex items-center gap-4 mr-10 flex-nowrap overflow-x-auto">
                                {/* Label */}
                                <label className="w-44">Amount Is:</label>

                                {/* VAT Type Radio Buttons */}
                                <div className="flex items-center gap-4 ml-1">
                                    <label className="flex items-center gap-2 whitespace-nowrap">
                                        <input
                                            type="radio"
                                            name="vatType"
                                            checked={
                                                data.isVatInclusive === true
                                            }
                                            onChange={() =>
                                                setData((prev) => ({
                                                    ...prev,
                                                    isVatInclusive: true,
                                                }))
                                            }
                                        />
                                        Vat Inclusive
                                    </label>

                                    <label className="flex items-center gap-2 whitespace-nowrap">
                                        <input
                                            type="radio"
                                            name="vatType"
                                            checked={
                                                data.isVatInclusive === false
                                            }
                                            onChange={() =>
                                                setData((prev) => ({
                                                    ...prev,
                                                    isVatInclusive: false,
                                                }))
                                            }
                                        />
                                        Vat Exclusive
                                    </label>
                                </div>

                                {/* VAT % Input */}
                                <div className="flex items-center gap-2 whitespace-nowrap">
                                    <label htmlFor="vat">VAT %</label>
                                    <input
                                        type="number"
                                        name="vat"
                                        id="vat"
                                        value={data.vat || ""}
                                        onChange={handleChange}
                                        className="border border-gray-300 rounded px-2 py-1 w-24"
                                    />
                                </div>
                            </div>

                            <div className="mr-10">
                                <div className="flex items-center gap-4">
                                    <label className="w-56">Invoice:</label>

                                    {/* File Input */}
                                    <input
                                        type="file"
                                        accept="image/*,application/pdf"
                                        onChange={handleInvoiceUpload}
                                    />
                                </div>

                                {/* Preview on next line */}
                                {invoiceFile && (
                                    <div className="mt-2 ml-56">
                                        {" "}
                                        {/* indented to align with input */}
                                        {invoiceFile.type.startsWith(
                                            "image/"
                                        ) ? (
                                            <img
                                                src={URL.createObjectURL(
                                                    invoiceFile
                                                )}
                                                alt="Invoice Preview"
                                                className="w-40 h-auto object-contain border rounded"
                                            />
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-gray-700">
                                                    {invoiceFile.name}
                                                </span>
                                            </div>
                                        )}
                                        {/* Remove Button */}
                                        <button
                                            type="button"
                                            onClick={() => setInvoiceFile(null)}
                                            className="text-red-500 hover:underline text-sm mt-1"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                onClick={() => navigate(-1)}
                            >
                                Cancel
                            </button>
                            <button disabled={isLoading} className="w-[120px]">
                                {isLoading ? <BtnLoader /> : "Add"}
                            </button>
                        </div>
                        {/* <div className="pt-5">
                            <MarkPurchasePaymentTable
                                transactions={ledger}
                                setTransactions={setLedger}
                                selectedLedgers={selectedLedgers}
                                setSelectedLedgers={setSelectedLedgers}
                                isTableLoading={isTableLoading}
                                type={"sales"}
                            />
                        </div> */}
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
