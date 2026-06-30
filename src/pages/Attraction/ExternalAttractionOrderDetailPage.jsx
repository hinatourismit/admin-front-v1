import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { formatDate } from "../../utils";

function ExternalAttractionOrderDetailPage() {
    const [data, setData] = useState({
        referenceNo: "",
        cost: 0,
        sellingPrice: 0,
        vendor: null,
        agent: null,
        attraction: null,
        activity: null,
        ticketUploadPath: "",
        amountDeductionRequested: false,
        amountDeducted: false,
        paymentMethod: "",
        createdAt: "",
        comment: "",
        admin: null,
    });

    const params = useParams();
    const orderId = params?.orderId || params?.id;

    const [isLoading, setIsLoading] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [error, setError] = useState("");
    const [selectedLedgers, setSelectedLedgers] = useState([]);
    const navigate = useNavigate();

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchOrderData = async () => {
        try {
            setIsLoading(true);
            setError("");
            const res = await axios.get(
                `/attractions/orders/external/single/${orderId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            const payload = res.data;
            setData((prev) => ({
                ...prev,
                referenceNo: payload?.referenceNo || payload?.ref || "",
                vendor: payload?.vendor || payload?.vendorId || null,
                attraction: payload?.attraction || null,
                activity: payload?.activity || null,
                agent: payload?.agent || payload?.reseller || null,
                cost: payload?.activityTotalCost || 0,
                sellingPrice: payload?.activityTotalPrice || 0,
                ticketUploadPath:
                    payload?.ticketUploadPath || payload?.filePath || "",
                amountDeductionRequested: Boolean(
                    payload?.amountDeductionRequested
                ),
                amountDeducted: Boolean(payload?.amountDeducted),
                paymentMethod: payload?.paymentMethod || "",
                createdAt: payload?.createdAt || payload?.date || "",
                comment: payload?.comment || "",
                admin: payload?.admin || null,
            }));

            setIsLoading(false);
        } catch (error) {
            console.log(error);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrderData();
    }, [orderId]);

    console.log(data, "external attraction order data");

    const handleDownload = async () => {
        if (!data?.ticketUploadPath) return;
        setDownloading(true);
        try {
            // Use the ticketUploadPath from payload directly. It may be an absolute or relative path.
            const response = await axios.get(
                `/attractions/orders/external/${orderId}/file`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                    responseType: "blob",
                }
            );

            const blob = response.data;
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            // Prefer a readable filename (referenceNo + ext)
            const filename = (data?.referenceNo || "ticket") + ".pdf";
            link.setAttribute("download", filename);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            setDownloading(false);
        } catch (error) {
            setDownloading(false);
            console.error("Error downloading ticket:", error);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    External Attraction Order Details
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/attractions" className="text-textColor">
                        Attractions
                    </Link>
                    <span>{">"} </span>
                    <Link to="/attractions/external" className="text-textColor">
                        External Orders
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
                            External Order Details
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
                                <label>Attraction</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.attraction?.title ||
                                        data?.attraction?.name ||
                                        data?.attraction ||
                                        "—"}
                                </span>
                            </div>
                            <div>
                                <label>Activity</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.activity?.name ||
                                        data?.activity ||
                                        "—"}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
                            <div>
                                <label>Cost</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.cost ?? "—"}
                                </span>
                            </div>
                            <div>
                                <label>Selling Price</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.sellingPrice ?? "—"}
                                </span>
                            </div>
                            <div>
                                <label>Ticket file</label>
                                {data?.ticketUploadPath ? (
                                    <>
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
                                                Download Ticket
                                            </div>
                                        )}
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
                                <label>Amount Deduction Requested</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.amountDeductionRequested
                                        ? "Yes"
                                        : "No"}
                                </span>
                            </div>
                            <div>
                                <label>Amount Deducted</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.amountDeducted ? "Yes" : "No"}
                                </span>
                            </div>
                            <div>
                                <label>Payment Method</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.paymentMethod || "—"}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                            <div>
                                <label>Vendor</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.vendor?.name || data?.vendor || "—"}
                                </span>
                            </div>
                            <div>
                                <label>Agent</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.agent?.name || data?.agent || "—"}
                                </span>
                            </div>
                            <div>
                                <label>Comment</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.comment || "—"}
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
                                <label>Created By</label>
                                <span className="block text-sm text-grayColor mt-1">
                                    {data?.admin?.name} ({data?.admin?.email})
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

export default ExternalAttractionOrderDetailPage;
