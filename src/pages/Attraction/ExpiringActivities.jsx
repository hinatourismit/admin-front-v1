import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import { PageLoader } from "../../components";
import Pagination from "../../components/Pagination";

const ExpiringActivityRow = ({
    activityName,
    attractionName,
    expiringDate,
    expireIn,
    type,
    activityId,
    attractionId,
}) => {
    return (
        <tr
            className="border-b border-tableBorderColor cursor-pointer"
            onClick={() =>
                window.open(
                    `/attractions/${attractionId}/edit/activities/${activityId}/edit`,
                    "_blank",
                )
            }
        >
            <td className="p-3">{activityName || "—"}</td>
            <td className="p-3">{attractionName || "—"}</td>
            <td className="p-3 capitalize">{type || "—"}</td>
            <td className="p-3">
                {expiringDate ? expiringDate.split("T")[0] : "—"}
            </td>
            <td className="p-3">{expireIn ?? "—"} days</td>
        </tr>
    );
};

export default function ExpiringActivitiesListPage() {
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        expireIn: 30,
        total: 0,
    });

    const [searchParams, setSearchParams] = useSearchParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const prevSearchParams = () => {
        let params = {};
        for (let [key, value] of searchParams.entries()) {
            params[key] = value;
        }
        return params;
    };

    const fetchExpiringActivities = async ({ skip, limit, expireIn }) => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/attractions/activities/near-expiry?expireIn=${expireIn}&skip=${skip+1}&limit=${limit}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            setActivities(response?.data?.data);
            setFilters((prev) => ({
                ...prev,
                total: response?.data?.total,
            }));
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        let skip =
            Number(searchParams.get("skip")) > 0
                ? Number(searchParams.get("skip")) - 1
                : 0;
        let limit =
            Number(searchParams.get("limit")) > 0
                ? Number(searchParams.get("limit"))
                : 10;
        let expireIn = searchParams.get("expireIn")
            ? Number(searchParams.get("expireIn"))
            : 30;

        setFilters((prev) => ({ ...prev, skip, limit, expireIn }));
        fetchExpiringActivities({ skip, limit, expireIn });
    }, [searchParams]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Expiring Activities
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Expiring Activities</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">All Expiring Activities</h1>
                        <select
                            value={filters.expireIn}
                            onChange={(e) => {
                                let params = prevSearchParams();
                                setSearchParams({
                                    ...params,
                                    expireIn: Number(e.target.value),
                                    skip: 0,
                                });
                            }}
                            className="w-auto"
                        >
                            <option value={1}>1 Day</option>
                            <option value={5}>5 Days</option>
                            <option value={7}>7 Days</option>
                            <option value={30}>30 Days</option>
                        </select>
                    </div>

                    {isLoading ? (
                        <PageLoader />
                    ) : activities?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                No expiring activities found.
                            </span>
                        </div>
                    ) : (
                        <div>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        <th className="font-[500] p-3">
                                            Activity
                                        </th>
                                        <th className="font-[500] p-3">
                                            Attraction
                                        </th>
                                        <th className="font-[500] p-3">
                                            Pricing Type
                                        </th>
                                        <th className="font-[500] p-3">
                                            Expiry Date
                                        </th>
                                        <th className="font-[500] p-3">
                                            Expiring In
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {activities?.map((item, index) => (
                                        <ExpiringActivityRow
                                            key={index}
                                            activityName={item?.activityName}
                                            attractionName={
                                                item?.attractionName
                                            }
                                            expiringDate={item?.expiringDate}
                                            expireIn={item?.expireIn}
                                            type={item?.type}
                                            activityId={item?.activityId}
                                            attractionId={item?.attractionId}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            <div className="p-4">
                                <Pagination
                                    limit={filters?.limit}
                                    skip={filters?.skip}
                                    total={filters?.total}
                                    incOrDecSkip={(number) => {
                                        let params = prevSearchParams();
                                        setSearchParams({
                                            ...params,
                                            skip: filters.skip + number + 1,
                                        });
                                    }}
                                    updateSkip={(skip) => {
                                        let params = prevSearchParams();
                                        setSearchParams({
                                            ...params,
                                            skip: skip + 1,
                                        });
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
