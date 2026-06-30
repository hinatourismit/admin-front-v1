import React, { useEffect, useState } from "react";

import { Pagination } from "../../../components";
import VoucherV3DailyReportsTableRow from "./VoucherV3DailyReportsTableRow";
import axios from "../../../axios";
import { useSelector } from "react-redux";

export default function VoucherV3DailyReportsTable({
    vouchers,
    filters,
    setFilters,
    setSchedules,
    fromDate,
    toDate,
}) {
    const [initialData, setInitialData] = useState({
        vehicles: [],
        drivers: [],
        vehicleTypes: [],
    });

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchVehiclesAndDrivers = async () => {
        try {
            const response = await axios.get(
                "/v2/vouchers/tours/transfers/initial-data",
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setInitialData((prev) => {
                return {
                    ...prev,
                    vehicles: response?.data?.vehicles,
                    vehicleTypes: response?.data?.vehicleTypes,
                    drivers: response?.data?.drivers,
                };
            });
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchVehiclesAndDrivers();
    }, []);

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                    <tr>
                        <th className="font-[500] p-3">#</th>
                        <th className="font-[500] p-3">Ref Number</th>
                        <th className="font-[500] p-3">On Date</th>
                        <th className="font-[500] p-3">Passenger Name</th>
                        <th className="font-[500] p-3">Tour Name</th>
                        <th className="font-[500] p-3 whitespace-nowrap">
                            Pickup Time
                        </th>
                        <th className="font-[500] p-3 whitespace-nowrap">
                            Return Time
                        </th>
                        <th className="font-[500] p-3">Pickup From</th>
                        <th className="font-[500] p-3">Transfer</th>
                        <th className="font-[500] p-3">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {vouchers?.map((voucher, index) => {
                        return (
                            <VoucherV3DailyReportsTableRow
                                key={index}
                                voucher={voucher}
                                index={index}
                                filters={filters}
                                setSchedules={setSchedules}
                                initialData={initialData}
                                fromDate={fromDate}
                                toDate={toDate}
                            />
                        );
                    })}
                </tbody>
            </table>

            <div className="p-4">
                <Pagination
                    limit={filters?.limit}
                    skip={filters?.skip}
                    total={filters?.totalVouchers}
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
    );
}
