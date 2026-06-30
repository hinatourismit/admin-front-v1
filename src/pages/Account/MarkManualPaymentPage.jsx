import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MultipleSelectDropdown, SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import MarkPurchasePaymentTable from "../../features/Accounts/componenets/MarkPurchasePaymentTable";
import { BsFillArrowRightCircleFill } from "react-icons/bs";

const isEditPermission = true;

export default function MarkManualPaymentPage() {
    const [data, setData] = useState({
        type: "sales",
        date: "",
        comments: "",
        method: "manual" || "",
        reload: true,
        clearanceStatus: "cleared",
        accounts: [],
    });

    console.log(data.accounts);

    const [isLoading, setIsLoading] = useState(false);
    const [isTableLoading, setIsTableLoading] = useState(false);

    const [invoiceFile, setInvoiceFile] = useState(null);
    const [error, setError] = useState("");
    const [chartOfAccountsDebit, setChartOfAccountsDebit] = useState([]);
    const [chartOfAccountsCredit, setChartOfAccountsCredit] = useState([]);
    const [ledger, setLedger] = useState([]);
    const [selectedLedgers, setSelectedLedgers] = useState([]);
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
        const { name, value } = e.target;

        setData({
            ...data,
            [name]: value,
        });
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

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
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
                if (value && key !== "reload") {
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

            const res = await axios.post(
                `/account/manual-payment/add`,
                formData,
                {
                    "Content-Type": "multipart/form-data",

                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setData((prev) => ({ ...prev, reload: !prev.reload }));

            setIsLoading(false);

            navigate("/accounts/manual-payment");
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

    // const fetchLedgerData = async () => {
    //     try {
    //         setIsTableLoading(true);
    //         const res = await axios.get(
    //             `/account/manual-payment/all/list?debitId=${data.debitChartAccountId}&creditId=${data.creditChartAccountId}`,
    //             {
    //                 headers: { Authorization: `Bearer ${jwtToken}` },
    //             }
    //         );
    //         setLedger(res.data);
    //         setIsTableLoading(false);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };

    // useEffect(() => {
    //     if (data.creditChartAccountId && data.debitChartAccountId) {
    //         fetchLedgerData();
    //     }
    // }, [data.debitChartAccountId, data.creditChartAccountId, data.reload]);

    // const handleCheck = async (e) => {
    //     try {
    //         e.preventDefault();
    //         setError("");

    //         setIsTableLoading(true);

    //         const res = await axios.get(`/account/manual-payment/all/list?`, {
    //             headers: { Authorization: `Bearer ${jwtToken}` },
    //         });
    //         setLedger(res.data);
    //         console.log(data.type);
    //         if (data.method === "fifo") {
    //             const response = await axios.post(
    //                 `/account/manual-payment/check`,
    //                 {
    //                     creditChartAccountId: data?.creditChartAccountId,
    //                     debitChartAccountId: data?.debitChartAccountId,
    //                     type: data?.type,
    //                     totalAmount: data?.totalAmount,
    //                 },
    //                 {
    //                     headers: { Authorization: `Bearer ${jwtToken}` },
    //                 }
    //             );

    //             setSelectedLedgers(response?.data);
    //         } else {
    //             setSelectedLedgers([]);
    //         }

    //         setIsTableLoading(false);
    //     } catch (error) {
    //         console.log(error);
    //         setIsLoading(false);
    //         setError(error.response.data.error || "somthing went wrong");
    //     }
    // };

    // useEffect(() => {
    //     if (data.debitChartAccountId) {
    //         handleCheck();
    //     }
    // }, [data.method]);

    const addAccountsRow = () => {
        setData({
            ...data,
            accounts: [
                ...data.accounts,
                { comments: "", totalAmount: "", drCr: "", chartAccountId: "" },
            ],
        });
    };

    const deleteAccountsRow = (index) => {
        setData((prevData) => {
            const updatedAccounts = [...prevData.accounts];
            updatedAccounts.splice(index, 1);
            return {
                ...prevData,
                accounts: updatedAccounts,
            };
        });
    };

    const setAccountsData = (key, value, index) => {
        const updData = { [key]: value };

        if (key === "debit" || key === "credit") {
            delete updData[key];
            updData["totalAmount"] = Number(value || 0);
            if (key === "debit") {
                updData["drCr"] = key;
            } else if (key === "credit") {
                updData["drCr"] = key;
            }
        }

        setData((prevData) => {
            const updatedAccounts = [...prevData.accounts];
            updatedAccounts[index] = {
                ...updatedAccounts[index],
                ...updData,
            };
            return {
                ...prevData,
                accounts: updatedAccounts,
            };
        });
    };
    const handleInvoiceUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInvoiceFile(file);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Mark Manual Entry Page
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
                        Manual Entry
                    </Link>
                    <span>{">"} </span>
                    <span>Add</span>
                </div>
            </div>
            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    <form action="" onSubmit={handleSubmit}>
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] mb-2">
                            <BsFillArrowRightCircleFill /> Payment Details
                        </h1>
                        <div className="grid grid-cols-4 gap-4">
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
                            <div>
                                <label htmlFor="">Date </label>
                                <input
                                    className=""
                                    type="date"
                                    name="date"
                                    value={data?.date || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            {/* <div>
                                <label htmlFor="">Total Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter Total Amount"
                                    name="totalAmount"
                                    value={data.totalAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "} */}
                            <div>
                                <label htmlFor="">Status *</label>
                                <SelectDropdown
                                    data={clearanceStatus}
                                    valueName={"name"}
                                    displayName={"name"}
                                    placeholder={"clearanceStatus"}
                                    selectedData={data?.clearanceStatus}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["clearanceStatus"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>{" "}
                        </div>{" "}
                        <div className="pt-2">
                            <label>Invoice:</label>

                            {/* File Input */}
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={handleInvoiceUpload}
                                className="max-w-lg"
                            />

                            {/* Preview on next line */}
                            {invoiceFile && (
                                <div className="mt-2">
                                    {" "}
                                    {/* indented to align with input */}
                                    {invoiceFile.type.startsWith("image/") ? (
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
                        <div className="pt-2">
                            <label htmlFor="">Comments</label>
                            <textarea
                                type="text"
                                placeholder="Enter Comments"
                                name="comments"
                                value={data.comments || ""}
                                onChange={handleChange}
                            />
                        </div>{" "}
                        {/* <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Payment Method
                        </h1>
                        <div>
                            <div>
                                <label>Select Method</label>
                                <div className="radio-group flex gap-10">
                                    <label htmlFor="fifo">
                                        <input
                                            type="radio"
                                            id="fifo"
                                            name="method"
                                            value="fifo"
                                            checked={data.method === "fifo"}
                                            onChange={handleChange}
                                        />
                                        <span>FIFO</span>
                                    </label>
                                    <label htmlFor="manual">
                                        <input
                                            type="radio"
                                            id="manual"
                                            name="method"
                                            value="manual"
                                            checked={data.method === "manual"}
                                            onChange={handleChange}
                                        />
                                        Manual
                                    </label>{" "}
                                    <button
                                        className="w-[120px] bg-green-600"
                                        onClick={handleCheck}
                                    >
                                        {isLoading ? <BtnLoader /> : "Apply"}
                                    </button>
                                </div>{" "}
                            </div>{" "}
                        </div> */}
                        {/* <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Ledgers
                        </h1> */}
                        <div className="pt-2">
                            {" "}
                            <div className="">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                        <tr>
                                            {isEditPermission && (
                                                <th className="p-2 border w-[35px]">
                                                    <div className="flex items-center justify-center">
                                                        <button
                                                            type="button"
                                                            className="w-[25px] h-[25px] rounded-full bg-green-500"
                                                            onClick={() =>
                                                                addAccountsRow()
                                                            }
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </th>
                                            )}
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
                                        {data.accounts.map((data, index) => (
                                            <tr
                                                key={index}
                                                className="border-b border-tableBorderColor"
                                            >
                                                {isEditPermission && (
                                                    <td className="p-2 border w-[35px] min-w-[35px]">
                                                        <div className="flex items-center justify-center">
                                                            <button
                                                                className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                                onClick={(
                                                                    e
                                                                ) => {
                                                                    deleteAccountsRow(
                                                                        index
                                                                    );
                                                                }}
                                                            >
                                                                -
                                                            </button>
                                                        </div>
                                                    </td>
                                                )}
                                                <td className="border w-[180px] min-w-[180px]">
                                                    <SelectDropdown
                                                        data={
                                                            chartOfAccountsCredit
                                                        }
                                                        displayName={"name"}
                                                        placeholder={
                                                            "Select Account"
                                                        }
                                                        selectedData={
                                                            data.chartAccountId
                                                        }
                                                        setSelectedData={(
                                                            val
                                                        ) =>
                                                            setAccountsData(
                                                                "chartAccountId",
                                                                val,
                                                                index
                                                            )
                                                        }
                                                        valueName={"_id"}
                                                        disabled={
                                                            !isEditPermission
                                                        }
                                                    />
                                                    {/* <select
                                                        id=""
                                                        name="chartAccountId"
                                                        value={
                                                            data.chartAccountId ||
                                                            ""
                                                        }
                                                        onChange={(e) =>
                                                            setAccountsData(
                                                                "chartAccountId",
                                                                e.target.value,
                                                                index
                                                            )
                                                        }
                                                        disabled={
                                                            !isEditPermission
                                                        }
                                                    >
                                                        <option value="" hidden>
                                                            Select Account
                                                        </option>
                                                        {chartOfAccountsCredit.map(
                                                            (c, cIndex) => (
                                                                <option
                                                                    value={
                                                                        c?._id
                                                                    }
                                                                    key={cIndex}
                                                                >
                                                                    {c?.name}
                                                                </option>
                                                            )
                                                        )}
                                                    </select> */}
                                                </td>
                                                <td className="border min-w-[100px]">
                                                    <input
                                                        type="text"
                                                        name="comments"
                                                        value={
                                                            data.comments || ""
                                                        }
                                                        onChange={(e) =>
                                                            setAccountsData(
                                                                "comments",
                                                                e.target.value,
                                                                index
                                                            )
                                                        }
                                                        className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                        disabled={
                                                            !isEditPermission ||
                                                            data.chartAccountId ===
                                                                ""
                                                        }
                                                    />
                                                </td>
                                                <td className="border min-w-[100px]">
                                                    <input
                                                        type="text"
                                                        name="debit"
                                                        value={
                                                            data.drCr ===
                                                            "debit"
                                                                ? data.totalAmount
                                                                : ""
                                                        }
                                                        onChange={(e) =>
                                                            setAccountsData(
                                                                "debit",
                                                                Number(
                                                                    e.target
                                                                        .value
                                                                ),
                                                                index
                                                            )
                                                        }
                                                        className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                        disabled={
                                                            !isEditPermission ||
                                                            data.chartAccountId ===
                                                                ""
                                                        }
                                                    />
                                                </td>
                                                <td className="border min-w-[100px]">
                                                    <input
                                                        type="text"
                                                        name="credit"
                                                        value={
                                                            data.drCr ===
                                                            "credit"
                                                                ? data.totalAmount
                                                                : ""
                                                        }
                                                        onChange={(e) =>
                                                            setAccountsData(
                                                                "credit",
                                                                Number(
                                                                    e.target
                                                                        .value
                                                                ),
                                                                index
                                                            )
                                                        }
                                                        className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                        disabled={
                                                            !isEditPermission ||
                                                            data.chartAccountId ===
                                                                ""
                                                        }
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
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
                            <button
                                disabled={!data.accounts.length}
                                className="w-[120px]"
                            >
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
