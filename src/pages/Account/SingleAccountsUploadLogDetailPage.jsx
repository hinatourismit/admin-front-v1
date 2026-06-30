import { useEffect, useState } from "react";
import { PageLoader } from "../../components";
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "../../axios";

export default function SingleAccountsUploadLogDetailPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [loading, setLoading] = useState(false);

    const [data, setData] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();
    const { id } = useParams();

    const fetchData = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(`/account/upload/logs/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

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
            const downloadUrl = `/account/upload/download/${id}`;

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
            link.setAttribute("download", data?.log?.referenceNumber); // Set the suggested download filename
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
                    Accounts Single Upload Log Details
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
                        Accounts Single Upload Log Details{" "}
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
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-6">
                                <div>
                                    <span className="text-gray-500">
                                        Reference Number:
                                    </span>
                                    <div className="font-medium text-gray-800">
                                        {data?.log?.referenceNumber}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Uploader:
                                    </span>
                                    <div
                                        onClick={() =>
                                            navigate(
                                                `/admins/${data?.log?.uploader?._id}/edit`
                                            )
                                        }
                                        className="font-medium text-gray-800 hover:underline cursor-pointer"
                                    >
                                        {data?.log?.uploader?.name} (
                                        {data?.log?.uploader?.email})
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Uploaded File:
                                    </span>
                                    <div className="flex items-center gap-2">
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

                                <div>
                                    <span className="text-gray-500">
                                        Upload Date:
                                    </span>
                                    <div className="font-medium text-gray-800">
                                        {new Date(
                                            data?.log?.uploadDateTime
                                        ).toLocaleString()}
                                    </div>
                                </div>
                                <div>
                                    <span className="text-gray-500">Type:</span>
                                    <div className="capitalize font-medium text-gray-800">
                                        {data?.log?.type}
                                    </div>
                                </div>
                            </div>

                            {/* Row 2: Counts */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-500">
                                        Total Count:
                                    </span>
                                    <div className="font-medium text-blue-600">
                                        {data?.log?.totalCount}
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

                        {/* Success Orders */}
                        {data?.success?.length > 0 && (
                            <div className="bg-white shadow-md rounded p-6 border border-green-200">
                                <h3 className="text-lg font-semibold text-green-700 mb-3">
                                    Successful Entries
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border">
                                        <thead className="bg-green-100 text-green-900">
                                            <tr>
                                                <th className="text-left px-4 py-2 border">
                                                    #
                                                </th>
                                                <th className="text-left px-4 py-2 border">
                                                    ID
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.success.map(
                                                (order, index) => (
                                                    <tr
                                                        key={order._id}
                                                        className="border-t hover:bg-green-50"
                                                    >
                                                        <td className="px-4 py-2 border">
                                                            {index + 1}
                                                        </td>
                                                        <td
                                                            // onClick={() =>
                                                            //     navigate(
                                                            //         `/visa/external-orders/${order._id}`
                                                            //     )
                                                            // }
                                                            className="px-4 py-2 border"
                                                        >
                                                            {
                                                                order?.reference
                                                                    ?.value
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Error Entries */}
                        {data?.errors?.length > 0 && (
                            <div className="bg-white shadow-md rounded p-6 border border-red-200">
                                <h3 className="text-lg font-semibold text-red-700 mb-3">
                                    Errors
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border">
                                        <thead className="bg-red-100 text-red-900">
                                            <tr>
                                                <th className="text-left px-4 py-2 border">
                                                    #
                                                </th>
                                                <th className="text-left px-4 py-2 border">
                                                    ID
                                                </th>
                                                <th className="text-left px-4 py-2 border">
                                                    Error Message
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.errors.map((err, index) => (
                                                <tr
                                                    key={err._id}
                                                    className="border-t hover:bg-red-50"
                                                >
                                                    <td className="px-4 py-2 border">
                                                        {index + 1}
                                                    </td>
                                                    <td className="px-4 py-2 border">
                                                        {err.reference?.value}
                                                    </td>
                                                    <td className="px-4 py-2 border break-all">
                                                        {err.error}
                                                    </td>
                                                </tr>
                                            ))}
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
