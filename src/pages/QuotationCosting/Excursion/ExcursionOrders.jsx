import React, { useEffect, useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { useSelector } from "react-redux";
import moment from "moment";

import { PageLoader, Pagination } from "../../../components";
import axios from "../../../axios";

const section = "b2b";

function ExcursionOrders() {
    const [isPageLoading, setIsPageLoading] = useState(true);
    const { filters, setFilters, fetchOrders } = useOutletContext();

    const navigate = useNavigate();

    const [attractionOrders, setAttractionOrders] = useState([]);
    // const [filters, setFilters] = useState({
    //     skip: 0,
    //     limit: 10,
    //     totalHotels: 0,
    //     referenceNumber: "",
    //     hotelBookingId: "",
    //     agentCode: "",
    //     supplier: "",
    //     checkInDate: "",
    //     checkOutDate: "",
    //     orderedDateFrom: "",
    //     orderedDateTo: "",
    //     hotel: "",
    //     status: "",
    // });

    const { jwtToken } = useSelector((state) => state.admin);

    // const handleChange = (e) => {
    //     setFilters((prev) => {
    //         return { ...prev, [e.target.name]: e.target.value };
    //     });
    // };

    // const clearFilters = () => {
    //     setFilters((prev) => {
    //         return {
    //             ...prev,
    //             skip: 0,
    //             limit: 10,
    //             referenceNumber: "",
    //             hotelBookingId: "",
    //             agentCode: "",
    //             supplier: "",
    //             checkInDate: "",
    //             checkOutDate: "",
    //             orderedDateFrom: "",
    //             orderedDateTo: "",
    //             hotel: "",
    //             status: "",
    //         };
    //     });
    //     fetchHotelOrders({
    //         skip: 0,
    //         limit: 10,
    //         referenceNumber: "",
    //         hotelBookingId: "",
    //         agentCode: "",
    //         supplier: "",
    //         checkInDate: "",
    //         checkOutDate: "",
    //         orderedDateFrom: "",
    //         orderedDateTo: "",
    //         hotel: "",
    //         status: "",
    //     });
    // };

    const fetchExcursionOrders = async ({ section, ...filters }) => {
        try {
            setIsPageLoading(true);

            let response;
            // if (section === "b2b") {
            response = await axios.get(
                `/quotation/excursions/orders/all?skip=${filters.skip}&limit=${filters.limit}&referenceNo=${filters.referenceNo}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            // } else {
            //     response = await axios.get(
            //         `/attractions/orders/b2c/all?skip=${filters.skip}&limit=${filters.limit}&referenceNo=${filters.referenceNo}&orderDateFrom=${filters.orderDateFrom}&orderDateTo=${filters.orderDateTo}&orderStatus=${filters.orderStatus}&traveller=${filters.traveller}`,
            //         {
            //             headers: { authorization: `Bearer ${jwtToken}` },
            //         }
            //     );
            // }

            setAttractionOrders(response?.data?.attractionOrders || []);
            setFilters((prev) => {
                return {
                    ...prev,
                    total: response?.data?.totalAttractionOrders,
                };
            });
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchExcursionOrders({ ...filters });
    }, [filters.skip]);

    return (
        <>
            {isPageLoading ? (
                <PageLoader />
            ) : attractionOrders?.length < 1 ? (
                <div className="p-6 flex flex-col items-center">
                    <span className="text-sm text-grayColor block mt-[6px]">
                        Oops.. No Attraction Orders Found
                    </span>
                </div>
            ) : (
                <div>
                    <table className="w-full">
                        <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                            <tr>
                                <th className="font-[500] p-3">Ref.No</th>
                                <th className="font-[500] p-3">Order Type</th>
                                {section !== "b2c" && (
                                    <th className="font-[500] p-3">Reseller</th>
                                )}
                                <th className="font-[500] p-3">Traveller</th>
                                <th className="font-[500] p-3">Activities</th>
                                <th className="font-[500] p-3">Amount</th>
                                <th className="font-[500] p-3">
                                    Payment Status
                                </th>
                                <th className="font-[500] p-3">Order Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {attractionOrders?.map((order, index) => {
                                return (
                                    <tr
                                        key={index}
                                        className="border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9]"
                                        onClick={() =>
                                            navigate(`${order?._id}`)
                                        }
                                    >
                                        <td className="p-3">
                                            {order?.referenceNumber}
                                        </td>
                                        <td className="p-3 capitalize">
                                            {section === "b2c"
                                                ? "B2C portal"
                                                : order?.orderType === "b2b-api"
                                                ? "API Gateway"
                                                : order?.orderType ===
                                                  "qtn-costing"
                                                ? "Quotation Costing"
                                                : "B2B Portal"}
                                            <span className="block text-sm text-grayColor mt-1">
                                                {moment(
                                                    order?.createdAt
                                                ).format("MMM D, YYYY HH:mm")}
                                            </span>
                                        </td>
                                        {section !== "b2c" && (
                                            <td className="p-3">
                                                {order?.reseller?.companyName} (
                                                {order?.reseller?.agentCode})
                                            </td>
                                        )}
                                        <td className="p-3">
                                            {order?.name}
                                            <span className="block">
                                                {order?.email}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            {order?.activitiesCount} Activities
                                        </td>
                                        <td className="p-3">
                                            {order?.totalAmount} AED
                                        </td>
                                        <td className="p-3">
                                            <span
                                                className={
                                                    "text-[12px] capitalize px-3 rounded py-[2px] font-medium " +
                                                    (order?.paymentState ===
                                                    "fully-paid"
                                                        ? "text-[#0ab39c] bg-[#0ab39c1A]"
                                                        : "bg-[#f7b84b1A] text-[#f7b84b]")
                                                }
                                            >
                                                {order?.paymentState || "N/A"}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <span
                                                className={
                                                    "text-[12px] capitalize px-3 rounded py-[2px] font-medium " +
                                                    (order?.orderStatus ===
                                                    "failed"
                                                        ? "bg-[#f065481A] text-[#f06548]"
                                                        : order?.orderStatus ===
                                                          "completed"
                                                        ? "text-[#0ab39c] bg-[#0ab39c1A]"
                                                        : "bg-[#f7b84b1A] text-[#f7b84b]")
                                                }
                                            >
                                                {order?.orderStatus}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    <div className="p-4">
                        <Pagination
                            limit={filters?.limit}
                            skip={filters?.skip}
                            total={filters?.totalAttractionOrders}
                            incOrDecSkip={(number) =>
                                setFilters((prev) => {
                                    return {
                                        ...prev,
                                        skip: prev.skip + number,
                                    };
                                })
                            }
                            updateSkip={(skip) =>
                                setFilters((prev) => {
                                    return { ...prev, skip };
                                })
                            }
                        />
                    </div>
                </div>
            )}
        </>
    );
}

export default ExcursionOrders;
