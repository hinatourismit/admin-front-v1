import React, { useRef, useState } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";

import { useXlsxFileChange, useHandleClickOutside } from "../../hooks";
import axios from "../../axios";
import { BtnLoader } from "../../components";
import { Link, useNavigate } from "react-router-dom";

export default function UploadExistingVisaModal({
    setIsUploadTicketModalOpen,
    setReload,
}) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [showProcessedSection, setShowProcessedSection] = useState(false);
    const [data, setData] = useState([]);

    const { jwtToken } = useSelector((state) => state.admin);
    const wrapperRef = useRef();
    const navigate = useNavigate();
    useHandleClickOutside(wrapperRef, () => setIsUploadTicketModalOpen(false));
    const {
        file,
        error: fileError,
        handleXlsxFileChange,
    } = useXlsxFileChange();
    const handleUploadVisa = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const formData = new FormData();

            formData.append("ext-visa", file);
            const url = "/visa/external/upload";

            const response = await axios.post(url, formData, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            // if (isNavigation === false) {
            //     addTickets(response.data?.newTickets);
            // }
            if (response?.data?.status === "error") {
                setError(
                    response?.data?.message || "Something went wrong, Try again"
                );
            } else {
                setData(response.data);
                setShowProcessedSection(true);
            }

            setIsLoading(false);
            setReload(true);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };
    // const handleXlsxDownload = () => {
    //     const xlsxPath = pnrAvailable
    //         ? "/xlsx/ticket-upload-format-Pnr.xlsx"
    //         : "/xlsx/ticket-upload-format-Non-Pnr.xlsx";

    //     // Create a temporary link and trigger download
    //     const a = document.createElement("a");
    //     a.href = xlsxPath;
    //     a.download = pnrAvailable
    //         ? "ticket-upload-format-Pnr.xlsx"
    //         : "ticket-upload-format-Non-Pnr.xlsx";

    //     document.body.appendChild(a);
    //     a.click();
    //     document.body.removeChild(a);
    // };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[500px] rounded shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <div>
                        <h2 className="font-medium">Upload Visa</h2>
                    </div>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsUploadTicketModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                {!showProcessedSection ? (
                    <form onSubmit={handleUploadVisa} className="p-4">
                        <label htmlFor="">XLSX File</label>
                        <input
                            type="file"
                            onChange={handleXlsxFileChange}
                            required
                        />

                        {/* <span className="block mt-2 text-sm text-grayColor">
                            Please upload only xlsx file. You can{" "}
                            <a
                                // href={
                                //     !pnrAvailable
                                //         ? "https://docs.google.com/spreadsheets/d/1Cu_rG0kci6r-38ezMRDBbHXlA6df7BZpYqruAxU2fAE/edit?usp=sharing"
                                //         : "https://docs.google.com/spreadsheets/d/1O2zxtnogVfLhfdzZ3tGHZ1WsUlpnFgyuDBMjM66dzEc/edit?usp=sharing"
                                // }
                                // target="blank"
                                className="text-blue-500 font-medium cursor-pointer"
                                onClick={handleXlsxDownload}
                            >
                                Download
                            </a>{" "}
                            file formate from here
                        </span> */}

                        {fileError && (
                            <span className="text-sm text-red-500 block mt-2">
                                {fileError}
                            </span>
                        )}

                        {error && (
                            <span className="text-sm text-red-500 block mt-2">
                                {error}
                            </span>
                        )}

                        <div className="flex items-center justify-end mt-5">
                            <button disabled={isLoading} className="w-[140px]">
                                {isLoading ? <BtnLoader /> : "Upload Visa"}
                            </button>
                        </div>
                    </form>
                ) : (
                    <></>
                )}

                {showProcessedSection ? (
                    <div className="p-4">
                        <div>
                            {" "}
                            <div>
                                {data?.message} with Reference No:{" "}
                                <span className="font-semibold">
                                    {data.referenceNumber}
                                </span>
                            </div>
                            <span className="font-normal text-sm text-gray-500">
                                You can continue using the app, we’ll notify you
                                once it’s complete.
                            </span>
                            {/* <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                                {data?.newTickets?.map((t, i) => (
                                    <span
                                        className="text-xs text-center bg-[#f3f6f9] py-1 px-2 rounded"
                                        key={i}
                                    >
                                        {t?.ticketNo || t?.pnr}
                                    </span>
                                ))}
                            </div> */}
                        </div>
                        {/* <div className="mt-4">
                            {" "}
                            <div>Ignored Orders:</div>
                            <div>
                                {data?.errorLogs?.map((t, i) => (
                                    <Link
                                        key={i}
                                        to={`/visa/upload/logs/${data?.uploadLogId}`}
                                    >
                                        <div className="flex gap-2 items-center ">
                                            <span className="text-xs bg-[#f3f6f9] py-1 px-2 rounded">
                                                {t?.data?.ID}
                                            </span>{" "}
                                            :
                                            <span className="text-xs text-red-500 block">
                                                {t?.error}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div> */}
                    </div>
                ) : (
                    <></>
                )}
            </div>
        </div>
    );
}
