import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { formatDate } from "../../utils";

function AccountChartLedgerDetailPage() {
    const [data, setData] = useState({
        referenceNo: "",
        date: "",
        narration: "",
        netAmount: 0,
        vatAmount: 0,
        govtChargeAmount: 0,
        drCr: "",
        totalAmount: 0,
        runningBalance: 0,
        chartOfAccountId: null,
        createdAt: "",
        updatedAt: "",
        productType: "",
        orderId: null,
        clearanceStatus: "",
        orderReferenceNo: "",
        description: "",
    });

    const params = useParams();
    const id = params?.id;

    const [isLoading, setIsLoading] = useState(false);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [error, setError] = useState("");
    const [selectedLedgers, setSelectedLedgers] = useState([]);
    const navigate = useNavigate();

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchOrderData = async () => {
        try {
            setIsLoading(true);
            setError("");
            const res = await axios.get(`/account/chart/ledger/${id}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });

            const payload = res.data.ledger;
            setData((prev) => ({
                ...prev,
                referenceNo: payload?.referenceNo || payload?.ref || "",
                date: payload?.date || "",
                narration: payload?.narration || "",
                netAmount: payload?.netAmount || 0,
                vatAmount: payload?.vatAmount || 0,
                govtChargeAmount: payload?.govtChargeAmount || 0,
                drCr: payload?.drCr || "",
                totalAmount: payload?.totalAmount || 0,
                runningBalance: payload?.runningBalance || 0,
                chartOfAccountId: payload?.chartOfAccountId || null,
                createdAt: payload?.createdAt || "",
                updatedAt: payload?.updatedAt || "",
                productType: payload?.productType || "",
                orderId: payload?.orderId || null,
                clearanceStatus: payload?.clearanceStatus || "",
                orderReferenceNo: payload?.orderReferenceNo || "",
                description: payload?.description || "",
            }));

            setIsLoading(false);
        } catch (error) {
            console.log(error);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrderData();
    }, [id]);

    const orderLink = [
        "attraction",
        "attraction-api",
        "attraction-transfer",
    ].includes(data?.productType)
        ? data?.orderReferenceNo?.startsWith("B2B")
            ? data?.productType == "attraction-api"
                ? `/attractions/orders/b2b-api/${data?.orderId}`
                : `/attractions/orders/b2b/${data?.orderId}`
            : `/attractions/orders/b2c/${data?.orderId}`
        : ["qtn-attraction", "qtn-attraction-transfer"].includes(
                data?.productType,
            )
          ? `/quotation/orders/excursion/${data?.orderId}`
          : ["hotel"].includes(data?.productType)
            ? `/hotels/reservation/${data?.orderId}`
            : ["qtn-hotel"].includes(data?.productType)
              ? `/quotation/orders/hotel/${data?.orderId}`
              : data?.productType === "ext-attraction"
                ? `/attractions/external/orders/${data?.orderId}`
                : data?.productType === "ext-visa"
                  ? `/visa/external-orders/${data?.orderId}`
                  : data?.productType === "quotation"
                    ? `/quotations/${data?.orderReferenceNo}`
                    : "#";

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">Ledger Details</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/accounts" className="text-textColor">
                        Accounts
                    </Link>
                    <span>{">"} </span>
                    <Link to="/accounts/chart" className="text-textColor">
                        Chart of Accounts
                    </Link>
                    <Link
                        to={`/accounts/chart/ledger/${id}`}
                        className="text-textColor"
                    >
                        Ledger Details
                    </Link>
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
                            Ledger Details
                        </h1>

                        {/* Basic Info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label>Reference No</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.referenceNo || "—"}
                                </span>
                            </div>

                            <div>
                                <label>Date</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {formatDate(data?.date) || "_"}
                                </span>
                            </div>
                            <div>
                                <label>Account Name</label>
                                <span className="uppercase block text-sm text-grayColor mt-1">
                                    {data?.chartOfAccountId?.name || "_"}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
                            <div>
                                <label>Naration</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.narration ?? "—"}
                                </span>
                            </div>
                            <div>
                                <label>Product Type</label>
                                <span className="uppercase block text-sm text-grayColor mt-1">
                                    {data?.productType ?? "—"}
                                </span>
                            </div>
                            <div>
                                <label>Order Details</label>
                                {data?.orderId ? (
                                    <>
                                        <Link
                                            to={orderLink}
                                            className="text-blue-500 underline text-sm"
                                        >
                                            {data?.orderReferenceNo || "_"}
                                        </Link>
                                    </>
                                ) : (
                                    <span className="block text-sm text-grayColor mt-1">
                                        —
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
                            <div>
                                <label>Net Amount</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.netAmount?.toFixed(2) ?? "_"}
                                </span>
                            </div>
                            <div>
                                <label>Vat Amount</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.vatAmount?.toFixed(2) ?? "_"}
                                </span>
                            </div>
                            <div>
                                <label>Gov Charge</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.govtChargeAmount?.toFixed(2) ?? "_"}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                            <div>
                                <label>Dr/Cr</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.drCr || "—"}
                                </span>
                            </div>
                            <div>
                                <label>Dr/Cr Amount</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.totalAmount || "—"}
                                </span>
                            </div>
                            <div>
                                <label>Clearance Status</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.clearanceStatus || "—"}
                                </span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                            <div>
                                <label>Description</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.description || "—"}
                                </span>
                            </div>
                        </div>

                        <h1 className="font-semibold flex items-center gap-2 text-[15px] my-5">
                            <BsFillArrowRightCircleFill /> Metadata
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label>Created At</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {formatDate(data?.createdAt)}
                                </span>
                            </div>
                            <div>
                                <label>Updated At</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {formatDate(data?.updatedAt)}
                                </span>
                            </div>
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

export default AccountChartLedgerDetailPage;
