import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import MarkPurchasePaymentTable from "../../features/Accounts/componenets/MarkPurchasePaymentTable";
import { BsFillArrowRightCircleFill } from "react-icons/bs";

export default function AddSalesPaymentPage() {
    const [data, setData] = useState({
        type: "sales",
        date: "",
        debitChartAccountId: "",
        creditChartAccountId: "",
        totalAmount: 0,
        comments: "",
        method: "manual" || "",
        reload: true,
        clearanceStatus: "cleared",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isTableLoading, setIsTableLoading] = useState(false);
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

            setChartOfAccountsCredit(
                res?.data?.chartAccounts.filter((ch) => {
                    return ch.type === "agent";
                })
            );
        } catch (error) {
            console.log(error);
        }
    };

    const fetchBankChartOfAccounts = async () => {
        try {
            const res = await axios.get(
                `/account/chart/all/nature/list?nature=${"BANK"}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setChartOfAccountsDebit(res?.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");
            const res = await axios.post(
                `/account/sales-payment/add`,
                {
                    date: data.date,
                    method: data.method,
                    creditChartAccountId: data?.creditChartAccountId,
                    debitChartAccountId: data?.debitChartAccountId,
                    type: data?.type,
                    totalAmount: data?.totalAmount,
                    selectedLedgers,
                    clearanceStatus: data?.clearanceStatus,
                    comments: data?.comments,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setData((prev) => ({ ...prev, reload: !prev.reload }));

            setIsLoading(false);
        } catch (error) {
            console.log(error);
            setIsLoading(false);
            setError(error.response.data.error || "somthing went wrong");
        }
    };

    useEffect(() => {
        fetchChartOfAccounts();
        fetchBankChartOfAccounts();
    }, []);

    const fetchLedgerData = async () => {
        try {
            setIsTableLoading(true);
            const res = await axios.get(
                `/account/sales-payment/all/list?drCr=${"debit"}&agentId=${
                    data.creditChartAccountId
                }`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setLedger(res.data);
            setIsTableLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (data.creditChartAccountId) {
            navigate(-1);
        }
    }, [data.reload]);

    const handleCheck = async (e) => {
        try {
            e.preventDefault();
            setError("");

            setIsTableLoading(true);

            const res = await axios.get(
                `/account/sales-payment/all/list?drCr=${"debit"}&agentId=${
                    data.creditChartAccountId
                }`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setLedger(res.data);
            console.log(data.type);
            if (data.method === "fifo") {
                const response = await axios.post(
                    `/account/sales-payment/check`,
                    {
                        creditChartAccountId: data?.creditChartAccountId,
                        debitChartAccountId: data?.debitChartAccountId,
                        type: data?.type,
                        totalAmount: data?.totalAmount,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );

                setSelectedLedgers(response?.data);
            } else {
                setSelectedLedgers([]);
            }

            setIsTableLoading(false);
        } catch (error) {
            console.log(error);
            setIsLoading(false);
            setError(error.response.data.error || "somthing went wrong");
        }
    };

    useEffect(() => {
        if (data.debitChartAccountId) {
            handleCheck();
        }
    }, [data.method]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Mark Payment Received
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/accounts/sales-payment"
                        className="text-textColor"
                    >
                        Payment Received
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
                            <div>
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
                            </div>{" "}
                            <div>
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
                            </div>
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
                            <div>
                                <label htmlFor="">Total Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter Total Amount"
                                    name="totalAmount"
                                    value={data.totalAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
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
                        <div className="mt-4">
                            <div>
                                <label htmlFor="">Comments</label>
                                <textarea
                                    type="text"
                                    placeholder="Enter Comments"
                                    name="comments"
                                    value={data.comments || ""}
                                    onChange={handleChange}
                                />
                            </div>{" "}
                        </div>
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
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
                                        disabled={
                                            data.creditChartAccountId === ""
                                        }
                                    >
                                        {isLoading ? <BtnLoader /> : "Apply"}
                                    </button>
                                </div>{" "}
                            </div>{" "}
                        </div>
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Ledgers
                        </h1>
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
                        <div className="pt-5">
                            <MarkPurchasePaymentTable
                                transactions={ledger}
                                setTransactions={setLedger}
                                selectedLedgers={selectedLedgers}
                                setSelectedLedgers={setSelectedLedgers}
                                isTableLoading={isTableLoading}
                                type={"sales"}
                            />
                        </div>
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
