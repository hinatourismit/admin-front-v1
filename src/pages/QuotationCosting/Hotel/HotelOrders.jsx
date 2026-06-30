import React, { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useSelector } from "react-redux";

import { PageLoader, Pagination } from "../../../components";
import { B2bHotelReservationSingleRow } from "../../../features/Hotels";
import axios from "../../../axios";
import { BiFilter } from "react-icons/bi";
import { FiDownload } from "react-icons/fi";
import HotelOrderSingleRow from "./HotelOrderSingleRow";

function HotelOrders() {
    const [isLoading, setIsLoading] = useState(true);
    const { filters, setFilters, fetchOrders } = useOutletContext();

    const [hotelOrders, setHotelOrders] = useState([]);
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

    const fetchHotelOrders = async ({ ...filters }) => {
        try {
            console.log("fetching orders...");
            setIsLoading(true);
            const response = await axios.get(
                `/quotation/hotels/orders/all?skip=${filters.skip}&limit=${filters.limit}&referenceNumber=${filters.referenceNo}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setHotelOrders(response?.data?.hotelOrders?.data || []);
            setFilters((prev) => {
                return {
                    ...prev,
                    total: response?.data?.hotelOrders?.totalHotelOrders,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchHotelOrders({ ...filters });
    }, [filters.skip]);

    return (
        <>
            {isLoading ? (
                <PageLoader />
            ) : !hotelOrders || hotelOrders?.length < 1 ? (
                <div className="p-6 flex flex-col items-center">
                    <span className="text-sm text-grayColor block mt-[6px]">
                        Oops.. No Orders Found
                    </span>
                </div>
            ) : (
                <div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                <tr>
                                    <th className="font-[500] p-3">Ref. No.</th>
                                    <th className="font-[500] p-3">
                                        Created At
                                    </th>
                                    <th className="font-[500] p-3">
                                        Hotel Name
                                    </th>
                                    <th className="font-[500] p-3">Reseller</th>
                                    <th className="font-[500] p-3">
                                        Booking Date
                                    </th>
                                    <th className="font-[500] p-3">Pax</th>
                                    <th className="font-[500] p-3">Price</th>
                                    <th className="font-[500] p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {hotelOrders?.map((order, index) => {
                                    return (
                                        <HotelOrderSingleRow
                                            key={index}
                                            order={order}
                                        />
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4">
                        <Pagination
                            limit={filters?.limit}
                            skip={filters?.skip}
                            total={filters?.totalHotels}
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

export default HotelOrders;
