import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import moment from "moment";
import { MdDelete } from "react-icons/md";

import { PageLoader, Pagination } from "../../components";
import VoucherV3TourTransferModal from "../../features/Voucher/components/VoucherV3TourTransferModal";
import axios from "../../axios";
import VouchersV3DailyReportPage from "./VouchersV3DailyReportPage";
import { BiFilter } from "react-icons/bi";
import { formatDate } from "../../utils";
import { FiDownload, FiLoader } from "react-icons/fi";

function getTomorrowsDate() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(tomorrow.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export default function SingleDriverTransferV3Page() {
    const { driverId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);

    const [driver, setDriver] = useState();

    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isDownloading, setIsDownloading] = useState(false);
    const [schedules, setSchedules] = useState([]);
    const [fromDateStr, setFromDate] = useState(
        queryParams.get("fromDate") ?? moment().format("YYYY-MM-DD")
    );
    const [toDateStr, setToDate] = useState(
        queryParams.get("toDate") ?? moment().format("YYYY-MM-DD")
    );
    const [refreshRange, setRefreshRange] = useState(0);

    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalSchedules: 0,
    });

    const { jwtToken } = useSelector((state) => state.admin);

    useEffect(() => {
        // if (refreshRange !== 0) {
        queryParams.set("fromDate", fromDateStr);
        queryParams.set("toDate", toDateStr);

        navigate({ search: queryParams.toString() }, { replace: true });
        // }
    }, [refreshRange]);

    const getSingleDriverTourDetailsWithTransfers = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/v2/vouchers/drivers/${driverId}/tours/transfers/all?skip=${filters.skip}&limit=${filters.limit}&fromDate=${fromDateStr}&toDate=${toDateStr}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setSchedules(response?.data?.vehicleSchedules);
            setFilters((prev) => {
                return {
                    ...prev,
                    totalSchedules: response?.data?.totalSchedules,
                };
            });
            setDriver(response?.data?.driver);
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
            setIsPageLoading(false);
        }
    };

    const downloadTranfersReport = async () => {
        try {
            setIsDownloading(true);

            const response = await axios.get(
                `/v2/vouchers/drivers/${driverId}/tours/transfers/pdf/download?fromDate=${fromDateStr}&toDate=${toDateStr}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                    responseType: "arraybuffer",
                }
            );

            const blob = new Blob([response.data], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);

            // Open the PDF in a new tab
            const downloadLink = document.createElement("a");
            downloadLink.href = url;
            downloadLink.download = "transfers.pdf"; // Set the desired filename
            downloadLink.style.display = "none"; // Hide the element
            document.body.appendChild(downloadLink);
            downloadLink.click();

            URL.revokeObjectURL(url);
        } catch (err) {
            console.log(err);
        } finally {
            setIsDownloading(false);
        }
    };

    const deleteVehicleSchedule = async (scheduleId) => {
        try {
            const isConfirm = window.confirm("Are you sure to delete this?");
            if (isConfirm) {
                await axios.delete(
                    `/v2/vouchers/tours/transfers/${scheduleId}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );

                const filteredSchedules = schedules.filter((item) => {
                    return item?._id !== scheduleId;
                });
                setSchedules(JSON.parse(JSON.stringify(filteredSchedules)));
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getSingleDriverTourDetailsWithTransfers();
    }, [refreshRange]);

    return (
        <div>
            <div>
                <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                    <h1 className="font-[600] text-[15px] uppercase">
                        {" "}
                        Driver Transfer Schedules
                    </h1>
                    <div className="text-sm text-grayColor">
                        <Link to="/" className="text-textColor">
                            Dashboard{" "}
                        </Link>
                        <span>{">"} </span>
                        <Link to="/vouchers/v2" className="text-textColor">
                            Vouchers{" "}
                        </Link>
                        <span>{">"} </span>
                        <Link to="/vouchers/v2" className="text-textColor">
                            {""?.slice(0, 4)}...{""?.slice(-3)}{" "}
                        </Link>
                        <span>{">"} </span>
                        <span>Tours </span>
                        <span>{">"} </span>
                        <span>
                            {""?.slice(0, 4)}...{""?.slice(-3)}{" "}
                        </span>
                        <span>{">"} </span>
                        <span>Transfer </span>
                    </div>
                </div>

                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">
                                {" "}
                                All Tour Transfer Schedules
                                <h2 className="text-sm text-gray-500">
                                    Driver Name: {driver?.driverName}
                                </h2>
                            </h1>

                            <div className="flex items-end gap-4 border-b border-dashed p-4">
                                <div className="">
                                    <label htmlFor="">From Date</label>
                                    <input
                                        type="date"
                                        name="fromDate"
                                        value={fromDateStr}
                                        onChange={(e) => {
                                            setFromDate(e.target.value);
                                            setToDate(e.target.value);
                                        }}
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="">To Date</label>
                                    <input
                                        type="date"
                                        name="toDate"
                                        value={toDateStr}
                                        onChange={(e) =>
                                            setToDate(e.target.value)
                                        }
                                    />
                                </div>
                                <button
                                    onClick={() =>
                                        setRefreshRange(refreshRange + 1)
                                    }
                                    className="flex items-center justify-center gap-[10px] px-3"
                                >
                                    <BiFilter />
                                </button>
                                <button
                                    onClick={downloadTranfersReport}
                                    disabled={isDownloading}
                                    className="flex items-center justify-center gap-[10px] px-3"
                                >
                                    {isDownloading ? (
                                        <div className="w-[15px] h-[15px] rounded-full border-2 border-white border-r-transparent animate-spin"></div>
                                    ) : (
                                        <FiDownload />
                                    )}
                                </button>
                            </div>
                        </div>
                        {isPageLoading ? (
                            <PageLoader />
                        ) : (
                            <div>
                                {schedules?.length < 1 ? (
                                    <div className="p-6 flex flex-col items-center">
                                        <span className="text-sm text-grayColor block mt-[6px]">
                                            Oops.. No Vehicle Schedules Found
                                        </span>
                                    </div>
                                ) : (
                                    <div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full">
                                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                                    <tr>
                                                        <th className="font-[500] p-3">
                                                            #
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Ref Number
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            On Date
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Passenger Name
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Tour Name
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Pickup Time
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Pickup From
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Vehicle
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Tour Way Type
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Type
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Action
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className="text-sm">
                                                    {schedules?.map(
                                                        (schedule, index) => {
                                                            return (
                                                                <tr
                                                                    key={index}
                                                                    className="border-b border-tableBorderColor"
                                                                >
                                                                    <td className="p-3 capitalize">
                                                                        {index +
                                                                            1}
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        {(schedule
                                                                            ?.voucherAmendmentId
                                                                            ?.referenceNumber && (
                                                                            <Link
                                                                                to={`/vouchers/v2/${schedule?.voucherId}`}
                                                                                className="text-blue-500 underline"
                                                                            >
                                                                                {
                                                                                    schedule
                                                                                        ?.voucherAmendmentId
                                                                                        ?.referenceNumber
                                                                                }
                                                                            </Link>
                                                                        )) ||
                                                                            "N/A"}
                                                                    </td>
                                                                    <td className="p-3">
                                                                        {formatDate(
                                                                            schedule.fromISODateTime
                                                                        )}
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        <span className="text-blue-500">
                                                                            {
                                                                                schedule
                                                                                    ?.voucherAmendmentId
                                                                                    ?.passengerName
                                                                            }
                                                                        </span>{" "}
                                                                        - (
                                                                        {schedule
                                                                            ?.voucherAmendmentId
                                                                            ?.noOfAdults ||
                                                                            "N/A"}{" "}
                                                                        Adults
                                                                        {schedule
                                                                            ?.voucherAmendmentId
                                                                            ?.noOfChildren
                                                                            ? ` + ${
                                                                                  schedule
                                                                                      ?.voucherAmendmentId
                                                                                      ?.noOfChildren
                                                                              } Children (
                                                                                        ${schedule?.voucherAmendmentId?.childrenAges
                                                                                            ?.map(
                                                                                                (
                                                                                                    item,
                                                                                                    index
                                                                                                ) => {
                                                                                                    return `${item}${
                                                                                                        index !==
                                                                                                        schedule
                                                                                                            ?.voucherAmendmentId
                                                                                                            ?.childrenAges
                                                                                                            ?.length -
                                                                                                            1
                                                                                                            ? ", "
                                                                                                            : ""
                                                                                                    }`;
                                                                                                }
                                                                                            )
                                                                                            .join(
                                                                                                ""
                                                                                            )}
                                                                                        )`
                                                                            : ""}
                                                                        )
                                                                        {schedule
                                                                            ?.voucherAmendmentId
                                                                            ?.basisOfTransfer
                                                                            ? ` - ${schedule?.voucherAmendmentId?.basisOfTransfer}`
                                                                            : ""}
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        {
                                                                            schedule
                                                                                ?.voucherAmendmentId
                                                                                ?.tours
                                                                                ?.tourName
                                                                        }{" "}
                                                                        {schedule
                                                                            ?.voucherAmendmentId
                                                                            ?.tours
                                                                            ?.tourType && (
                                                                            <span className="block text-[13px] text-grayColor capitalize">
                                                                                (
                                                                                {
                                                                                    schedule
                                                                                        ?.voucherAmendmentId
                                                                                        ?.tours
                                                                                        ?.tourType
                                                                                }

                                                                                )
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        {moment(
                                                                            schedule.fromISODateTime
                                                                        )
                                                                            .utcOffset(
                                                                                schedule.utcOffset
                                                                            )
                                                                            .format(
                                                                                "HH:mm"
                                                                            ) ||
                                                                            "N/A"}
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        {schedule
                                                                            ?.voucherAmendmentId
                                                                            ?.tours
                                                                            ?.pickupFrom ||
                                                                            "N/A"}
                                                                    </td>

                                                                    <td className="p-3 capitalize">
                                                                        {schedule
                                                                            ?.vehicleId
                                                                            ?.vehicleModel
                                                                            ?.modelName ||
                                                                            "N/A"}
                                                                        -{" "}
                                                                        {
                                                                            schedule
                                                                                ?.vehicleId
                                                                                ?.registrationNumber
                                                                        }
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        {schedule?.tourWayType ||
                                                                            "N/A"}
                                                                    </td>
                                                                    <td className="p-3 capitalize">
                                                                        {" "}
                                                                        {
                                                                            schedule?.type
                                                                        }
                                                                    </td>
                                                                    <td className="p-3">
                                                                        <button
                                                                            className="bg-transparent text-red-500 text-xl"
                                                                            onClick={() =>
                                                                                deleteVehicleSchedule(
                                                                                    schedule?._id
                                                                                )
                                                                            }
                                                                        >
                                                                            <MdDelete />
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            );
                                                        }
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>

                                        <div className="p-4">
                                            <Pagination
                                                limit={filters?.limit}
                                                skip={filters?.skip}
                                                total={filters?.totalSchedules}
                                                incOrDecSkip={(number) =>
                                                    setFilters((prev) => {
                                                        return {
                                                            ...prev,
                                                            skip:
                                                                prev.skip +
                                                                number,
                                                        };
                                                    })
                                                }
                                                updateSkip={(skip) =>
                                                    setFilters((prev) => {
                                                        return {
                                                            ...prev,
                                                            skip,
                                                        };
                                                    })
                                                }
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <VouchersV3DailyReportPage
                fromDate={fromDateStr}
                toDate={toDateStr}
                refreshRange={refreshRange}
                setSchedules={setSchedules}
            />
        </div>
    );
}
