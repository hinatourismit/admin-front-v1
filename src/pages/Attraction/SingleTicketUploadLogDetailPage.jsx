import { useEffect, useState } from "react";
import { PageLoader } from "../../components";
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "../../axios";

export default function SingleTicketUploadLogDetailPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [loading, setLoading] = useState(false);

    const [data, setData] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();
    const { id } = useParams();

    const fetchData = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/attractions/tickets/upload/logs/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setData(response.data);
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDownload = async () => {
        try {
            setLoading(true);
            const downloadUrl = `/attractions/tickets/upload/logs/${id}/download`;

            const response = await axios.get(downloadUrl, {
                headers: {
                    authorization: `Bearer ${jwtToken}`,
                },
                responseType: "blob",
            });

            const blob = response.data;

            // Create a temporary URL for the Blob
            const url = window.URL.createObjectURL(blob);

            // Create a temporary anchor element to trigger the download
            const link = document.createElement("a");
            link.href = url;
            // Set the suggested download filename. Use originalName if available, else fileName.
            link.setAttribute("download", data?.log?.referenceNo); // Set the suggested download filename
            document.body.appendChild(link); // Append to body (necessary for Firefox)
            link.click(); // Programmatically click the link to trigger download

            // Clean up the temporary URL and link
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Error during file download:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Single Ticket Upload Log Details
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
                        Single Ticket Upload Log Details
                    </Link>
                </div>
            </div>
            <div className="p-6">
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="max-w-6xl mx-auto space-y-6">
                        {/* Log Metadata */}
                        <div className="bg-white shadow-md rounded p-6 border border-gray-200">
                            <h2 className="text-md font-semibold text-gray-800 mb-4">
                                Upload Summary
                            </h2>
                            {/* Row 1: Details */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-6">
                                <div>
                                    <span className="text-gray-500">
                                        Reference Number:
                                    </span>
                                    <div className="font-medium text-gray-800">
                                        {data?.log?.referenceNo}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Uploader:
                                    </span>
                                    <div
                                        onClick={() =>
                                            navigate(
                                                `/admins/${data?.log?.admin?._id}/edit`,
                                            )
                                        }
                                        className="font-medium text-gray-800 hover:underline cursor-pointer"
                                    >
                                        {data?.log?.admin?.name} (
                                        {data?.log?.admin?.email})
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Upload Date:
                                    </span>
                                    <div className="font-medium text-gray-800">
                                        {new Date(
                                            data?.log?.createdAt,
                                        ).toLocaleString()}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Uploaded File:
                                    </span>
                                    <div className="flex items-center gap-2 justify-center">
                                        {loading ? (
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
                                                // onClick={handleDownload}
                                                className="text-sm text-blue-600 hover:cursor-not-allowed"
                                            >
                                                Download File
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Row 2: Counts */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-500">
                                        Total Quantity:
                                    </span>
                                    <div className="font-medium text-blue-600">
                                        {data?.log?.quantity}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Success Count:
                                    </span>
                                    <div className="font-medium text-green-600">
                                        {data?.log?.successCount}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Error Count:
                                    </span>
                                    <div className="font-medium text-red-600">
                                        {data?.log?.errorCount}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {data?.log?.error && (
                            <div className="bg-white shadow-md rounded p-6 border border-red-200">
                                <h3 className="text-lg font-semibold text-red-700 mb-3">
                                    Processing Errors
                                </h3>
                                <p className="text-sm text-red-600 mb-4">
                                    {data?.log?.error}
                                </p>
                            </div>
                        )}

                        {/* Success Orders */}
                        {data?.successfulTickets?.length > 0 && (
                            <div className="bg-white shadow-md rounded p-6 border border-green-200">
                                <h3 className="text-lg font-semibold text-green-700 mb-3">
                                    Successful Tickets
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border">
                                        <thead className="bg-green-100 text-green-900">
                                            <tr>
                                                <th className="text-left px-4 py-2 border">
                                                    #
                                                </th>
                                                <th className="text-left px-4 py-2 border">
                                                    Ticket No
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.successfulTickets.map(
                                                (t, index) => (
                                                    <tr
                                                        key={t._id}
                                                        className="border-t hover:bg-green-50"
                                                    >
                                                        <td className="px-4 py-2 border">
                                                            {index + 1}
                                                        </td>
                                                        <td
                                                            onClick={() =>
                                                                navigate(
                                                                    `/visa/external-orders/${t._id}`,
                                                                )
                                                            }
                                                            className="px-4 py-2 border text-blue-600 hover:underline cursor-pointer"
                                                        >
                                                            {t?.ticketNo}
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Error Entries */}
                        {data?.log?.errorTickets?.length > 0 && (
                            <div className="bg-white shadow-md rounded p-6 border border-red-200">
                                <h3 className="text-lg font-semibold text-red-700 mb-3">
                                    Ticket Errors
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border">
                                        <thead className="bg-red-100 text-red-900">
                                            <tr>
                                                <th className="text-left px-4 py-2 border">
                                                    #
                                                </th>
                                                <th className="text-left px-4 py-2 border">
                                                    Ticket No
                                                </th>
                                                <th className="text-left px-4 py-2 border">
                                                    Error Message
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data?.log?.errorTickets.map(
                                                (obj, index) => (
                                                    <tr
                                                        key={obj._id}
                                                        className="border-t hover:bg-red-50"
                                                    >
                                                        <td className="px-4 py-2 border">
                                                            {index + 1}
                                                        </td>
                                                        <td className="px-4 py-2 border">
                                                            {obj.ticketNo}
                                                        </td>
                                                        <td className="px-4 py-2 border break-all">
                                                            {obj.error}
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
