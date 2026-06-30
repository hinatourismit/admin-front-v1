import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import { BtnLoader, PageLoader } from "../../components";
import Pagination from "../../components/Pagination";
import { toast } from "../../utils/toast";

const STATUS_OPTIONS = ["", "unmapped", "mapped", "imported-as-new"];

const statusBadge = (status) => {
    const map = {
        unmapped: "bg-[#f1556c]/10 text-[#f1556c]",
        mapped: "bg-[#1abc9c]/10 text-[#1abc9c]",
        "imported-as-new": "bg-[#4a7bf7]/10 text-[#4a7bf7]",
    };
    return map[status] || "bg-gray-100 text-gray-500";
};

export default function TcttStagingListPage() {
    const [attractions, setAttractions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);
    const [filters, setFilters] = useState({
        page: 1,
        limit: 20,
        mappingStatus: "",
        search: "",
        total: 0,
    });

    const [searchParams, setSearchParams] = useSearchParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchStaging = async ({ page, limit, mappingStatus, search }) => {
        try {
            setIsLoading(true);
            const response = await axios.get(
                `/attractions/tctt/attractions?page=${page}&limit=${limit}&mappingStatus=${mappingStatus}&search=${search}`,
                { headers: { Authorization: `Bearer ${jwtToken}` } }
            );
            setAttractions(response?.data?.attractions || []);
            setFilters((prev) => ({ ...prev, total: response?.data?.total || 0 }));
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toast.error(err?.response?.data?.error || "Failed to load TCTT catalog");
        }
    };

    useEffect(() => {
        const page = Number(searchParams.get("page")) > 0 ? Number(searchParams.get("page")) : 1;
        const limit = Number(searchParams.get("limit")) > 0 ? Number(searchParams.get("limit")) : 20;
        const mappingStatus = searchParams.get("mappingStatus") || "";
        const search = searchParams.get("search") || "";
        setFilters((prev) => ({ ...prev, page, limit, mappingStatus, search }));
        fetchStaging({ page, limit, mappingStatus, search });
    }, [searchParams]);

    const handleSync = async () => {
        try {
            setIsSyncing(true);
            const response = await axios.post(
                `/attractions/tctt/sync`,
                {},
                { headers: { Authorization: `Bearer ${jwtToken}` } }
            );
            const s = response?.data;
            toast.success(
                `Sync complete: ${s?.attractions?.new || 0} new, ${s?.attractions?.updated || 0} updated, ${s?.attractions?.removed || 0} removed`
            );
            if (s?.errorCount) toast.warning(`${s.errorCount} item(s) had sync errors`);
            setIsSyncing(false);
            fetchStaging(filters);
        } catch (err) {
            setIsSyncing(false);
            toast.error(err?.response?.data?.error || "Sync failed (check TCTT credentials)");
        }
    };

    const setParam = (patch) => {
        const params = {};
        for (let [k, v] of searchParams.entries()) params[k] = v;
        setSearchParams({ ...params, ...patch });
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">TCTT Catalog</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">Dashboard </Link>
                    <span>{">"} </span>
                    <span>TCTT Catalog</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed p-4">
                        <h1 className="font-medium">Travellers Choice Attractions (staging)</h1>
                        <button
                            className="px-4 h-[35px] rounded bg-primaryColor text-white text-sm font-medium disabled:opacity-60"
                            onClick={handleSync}
                            disabled={isSyncing}
                        >
                            {isSyncing ? <BtnLoader /> : "Sync from TCTT"}
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 p-4">
                        <select
                            className="h-[40px] rounded border px-3 text-sm"
                            value={filters.mappingStatus}
                            onChange={(e) => setParam({ mappingStatus: e.target.value, page: 1 })}
                        >
                            {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                    {s === "" ? "All statuses" : s}
                                </option>
                            ))}
                        </select>
                        <input
                            type="text"
                            className="h-[40px] rounded border px-3 text-sm flex-1 min-w-[200px]"
                            placeholder="Search title or TCTT id"
                            defaultValue={filters.search}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") setParam({ search: e.target.value, page: 1 });
                            }}
                        />
                    </div>

                    {isLoading ? (
                        <PageLoader />
                    ) : attractions.length === 0 ? (
                        <div className="p-6 text-center text-sm text-grayColor">
                            No staged attractions. Click "Sync from TCTT" to pull the catalog.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-[#f9fafb] text-left text-[13px] text-grayColor">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">TCTT Id</th>
                                        <th className="px-4 py-3 font-medium">Title</th>
                                        <th className="px-4 py-3 font-medium">Type</th>
                                        <th className="px-4 py-3 font-medium">From (hint)</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attractions.map((a) => (
                                        <tr key={a._id} className="border-t">
                                            <td className="px-4 py-3">{a.tcttPublicId}</td>
                                            <td className="px-4 py-3 font-medium">{a.title}</td>
                                            <td className="px-4 py-3">{a.attractionType}</td>
                                            <td className="px-4 py-3">
                                                {a.adultLowPrice != null ? `AED ${a.adultLowPrice}` : "-"}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className={`rounded px-2 py-1 text-[12px] font-medium ${statusBadge(a.mappingStatus)}`}>
                                                    {a.mappingStatus}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <Link
                                                    to={`/attractions/tctt/${a._id}`}
                                                    className="text-blue-500 hover:underline"
                                                >
                                                    {a.mappingStatus === "unmapped" ? "Map / Import" : "Manage"}
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="p-4">
                        <Pagination
                            skip={filters.page - 1}
                            limit={filters.limit}
                            total={filters.total}
                            incOrDecSkip={(n) => setParam({ page: filters.page + n })}
                            updateSkip={(p) => setParam({ page: p + 1 })}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
