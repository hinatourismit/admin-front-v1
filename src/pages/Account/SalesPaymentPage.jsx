import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageLoader, SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import MarkPurchasePaymentTable from "../../features/Accounts/componenets/MarkPurchasePaymentTable";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { formatDate } from "../../utils";

function SalesPaymentDetailPage() {
    const [data, setData] = useState({
        type: "purchase",
        date: "",
        debitChartAccountId: "",
        creditChartAccountId: "",
        totalAmount: 0,
        comments: "",
        clearanceStatus: "",
        changedStatus: "",
        pendingBalance: 0,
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
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setButtonLoading(true);
            setError("");
            const res = await axios.patch(
                `/account/sales-payment/status/${id}`,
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
            const res = await axios.get(`/account/sales-payment/single/${id}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            const {
                type,
                date,
                debitChartAccountId,
                creditChartAccountId,
                totalAmount,
                comments,
                selectedLedgers,
                clearanceStatus,
                pendingBalance,
            } = res.data;
            setData({
                type,
                date,
                debitChartAccountId,
                creditChartAccountId,
                totalAmount,
                comments,
                clearanceStatus,
                pendingBalance,
            });
            setLedger(selectedLedgers || []);
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchLedgerData();
    }, [data.clearanceStatus]);

    console.log(data, "data");

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Payment Received Details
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
                        Payment Received Details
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
                            Payment Received Details
                        </h1>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label htmlFor="">Debit Accounts *</label>
                                <h5 className="font-[100] text-sm">
                                    {data?.debitChartAccountId?.name}
                                </h5>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.debitChartAccountId?.code}
                                </span>
                            </div>{" "}
                            <div>
                                <label htmlFor="">Credit Accounts *</label>
                                <h5 className="font-[100] text-sm">
                                    {data?.creditChartAccountId?.name}
                                </h5>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.creditChartAccountId?.code}
                                </span>
                            </div>
                            <div>
                                <label htmlFor="">Amount/Date * </label>
                                <h5 className="font-[100] text-sm">
                                    {data?.totalAmount}
                                </h5>
                                <span className="block text-sm text-grayColor mt-1">
                                    {formatDate(data?.date)}
                                </span>
                            </div>
                            <div>
                                <label htmlFor="">Pending Balance * </label>
                                <h5 className="font-[100] text-sm">
                                    {data?.pendingBalance || 0}
                                </h5>
                            </div>
                            <div>
                                <label htmlFor="">Comments *</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.comments}
                                </span>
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

                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Marked Ledgers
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
                        </div>
                        <div className="pt-5">
                            {
                                <AddSalesPaymentSection
                                    debitChartAccountId={
                                        data.debitChartAccountId._id
                                    }
                                    creditChartAccountId={
                                        data.creditChartAccountId._id
                                    }
                                    clearanceStatus={data.clearanceStatus}
                                    pendingBalance={data.pendingBalance}
                                    comments={data.comments}
                                    paymentId={id}
                                    fetchLedgerData={fetchLedgerData}
                                    date={data.date}
                                />
                            }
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

export default SalesPaymentDetailPage;

function AddSalesPaymentSection({
    debitChartAccountId,
    creditChartAccountId,
    clearanceStatus,
    pendingBalance,
    comments,
    paymentId,
    fetchLedgerData,
    date,
}) {
    const [data, setData] = useState({
        type: "sales",
        date,
        debitChartAccountId,
        creditChartAccountId,
        pendingBalance,
        comments,
        method: "manual" || "",
        reload: true,
        clearanceStatus,
        paymentId,
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isTableLoading, setIsTableLoading] = useState(false);
    const [error, setError] = useState("");
    const [ledger, setLedger] = useState([]);
    const [selectedLedgers, setSelectedLedgers] = useState([]);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setData({
            ...data,
            [name]: value,
        });
    };
    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");
            const res = await axios.post(
                `/account/sales-payment/${data?.paymentId}/add`,
                {
                    method: data.method,
                    selectedLedgers,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            fetchLedgerDatas();
            fetchLedgerData();

            setIsLoading(false);
        } catch (error) {
            console.log(error);
            setIsLoading(false);
            setError(error.response.data.error || "somthing went wrong");
        }
    };

    const fetchLedgerDatas = async () => {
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

    // useEffect(() => {
    //     if (data.creditChartAccountId) {
    //         fetchLedgerData();
    //     }
    // }, [data.reload]);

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
                        totalAmount: data?.pendingBalance,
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
        <form action="" onSubmit={handleSubmit}>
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
                <span className="text-sm block text-red-500 mt-2">{error}</span>
            )}
        </form>
    );
}
