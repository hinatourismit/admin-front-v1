import React, { useEffect, useState } from "react";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { PageLoader, Pagination } from "../../components";
import { BiFilter } from "react-icons/bi";
import moment from "moment";
import { Link } from "react-router-dom";
import { MdOpenInNew } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const isObjectId = (value) => {
    return /^[a-f\d]{24}$/i.test(value);
};

function B2BMarkupProfileAuditLogsPage() {
    const { jwtToken } = useSelector((state) => state.admin);

    const [logs, setLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [referencePopup, setReferencePopup] = useState({
        isOpen: false,
        loading: false,
        data: null,
        position: {
            top: 0,
            left: 0,
        },
    });

    const [totalLogs, setTotalLogs] = useState(0);

    const [filters, setFilters] = useState({
        fromDate: "",
        toDate: "",
        updateType: "",
        search: "",
    });

    const [pagination, setPagination] = useState({
        skip: 0,
        limit: 10,
    });

    const [expandedLog, setExpandedLog] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters({
            ...filters,
            [name]: value,
        });
    };

    const getAuditLogs = async (
        customFilters = filters,
        customPagination = pagination,
    ) => {
        try {
            setIsLoading(true);

            const query = new URLSearchParams({
                fromDate: customFilters.fromDate || "",
                toDate: customFilters.toDate || "",
                updateType: customFilters.updateType || "",
                search: customFilters.search || "",
                skip: customPagination.skip,
                limit: customPagination.limit,
            }).toString();

            const res = await axios.get(`profile/b2b/audit-logs?${query}`, {
                headers: {
                    Authorization: `Bearer ${jwtToken}`,
                },
            });

            setLogs(res.data?.logs || []);
            setTotalLogs(res.data?.total || 0);

            setIsLoading(false);
        } catch (error) {
            console.log(error);

            setIsLoading(false);
        }
    };

    useEffect(() => {
        getAuditLogs();
    }, [pagination.skip]);

    const clearFilters = () => {
        const resetFilters = {
            fromDate: "",
            toDate: "",
            updateType: "",
            search: "",
        };

        setFilters(resetFilters);

        const resetPagination = {
            skip: 0,
            limit: 10,
        };

        setPagination(resetPagination);

        getAuditLogs(resetFilters, resetPagination);
    };

    const getUpdateTypeColor = (type) => {
        switch (type) {
            case "update_one":
                return "bg-blue-100 text-blue-700";

            case "update_selected":
                return "bg-yellow-100 text-yellow-700";

            case "update_all":
                return "bg-green-100 text-green-700";

            case "full_profile_selected":
                return "bg-purple-100 text-purple-700";

            case "single_profile_assign":
                return "bg-orange-100 text-orange-700";

            case "single_profile_create":
                return "bg-pink-100 text-pink-700";

            case "edit_markup":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setReferencePopup((prev) => ({
                ...prev,
                isOpen: false,
            }));
        };

        window.addEventListener("scroll", handleScroll, true);

        return () => {
            window.removeEventListener("scroll", handleScroll, true);
        };
    }, []);

    const openReferencePopup = async (e, id) => {
        try {
            const rect = e.currentTarget.getBoundingClientRect();

            const popupWidth = 280;

            const left =
                rect.left + popupWidth > window.innerWidth
                    ? window.innerWidth - popupWidth - 20
                    : rect.left;

            setReferencePopup({
                isOpen: true,
                loading: true,
                data: null,
                position: {
                    top: rect.bottom + 8,
                    left,
                },
            });

            const res = await axios.get(`/profile/b2b/audit-reference/${id}`, {
                headers: {
                    Authorization: `Bearer ${jwtToken}`,
                },
            });

            setReferencePopup((prev) => ({
                ...prev,
                loading: false,
                data: res.data,
            }));
        } catch (err) {
            console.log(err);

            setReferencePopup((prev) => ({
                ...prev,
                loading: false,
                data: null,
            }));
        }
    };
    return (
        <div>
            {/* FILTER SECTION */}
            <div className="py-5 px-10">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">
                            Markup Profile Audit Logs
                        </h1>
                    </div>

                    <form
                        className="flex items-end gap-4 border-b border-dashed p-4 flex-wrap"
                        onSubmit={(e) => {
                            e.preventDefault();

                            const updatedPagination = {
                                ...pagination,
                                skip: 0,
                            };

                            setPagination(updatedPagination);

                            getAuditLogs(filters, updatedPagination);
                        }}
                    >
                        <div>
                            <label>Date From</label>

                            <input
                                type="date"
                                name="fromDate"
                                value={filters.fromDate || ""}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Date To</label>

                            <input
                                type="date"
                                name="toDate"
                                value={filters.toDate || ""}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Update Type</label>

                            <select
                                name="updateType"
                                value={filters.updateType}
                                onChange={handleChange}
                            >
                                <option value="">All</option>

                                <option value="update_one">Update One</option>

                                <option value="update_selected">
                                    Update Selected
                                </option>

                                <option value="update_all">Update All</option>

                                <option value="full_profile_selected">
                                    Full Profile Selected
                                </option>

                                <option value="single_profile_assign">
                                    Single Profile Assign
                                </option>

                                <option value="single_profile_create">
                                    Single Profile Create
                                </option>
                            </select>
                        </div>

                        {/* <div>
                            <label>Search Reseller</label>

                            <input
                                type="text"
                                name="search"
                                placeholder="Search reseller id"
                                value={filters.search}
                                onChange={handleChange}
                            />
                        </div> */}

                        <button className="flex items-center justify-center gap-[10px] w-[120px]">
                            <BiFilter />
                            Filter
                        </button>

                        <button
                            className="bg-slate-200 text-textColor w-[100px]"
                            onClick={clearFilters}
                            type="button"
                        >
                            Clear
                        </button>
                    </form>
                </div>
            </div>

            {/* TABLE SECTION */}
            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="flex flex-col justify-center items-center py-5 px-10">
                    <div className="w-full bg-white rounded shadow-md overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-[#f3f6f9] text-gray-600 text-sm uppercase">
                                <tr>
                                    <th className="font-semibold p-3 text-left">
                                        Sl No
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        Type
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        Action
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        Actioner
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        Resellers
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        Documents
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        Date
                                    </th>

                                    <th className="font-semibold p-3 text-left">
                                        View
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="text-sm">
                                {logs?.map((log, index) => (
                                    <React.Fragment key={log?._id}>
                                        <tr className="border-b border-gray-200 hover:bg-gray-50">
                                            <td className="p-3">
                                                {pagination.skip *
                                                    pagination.limit +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="p-3">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium ${getUpdateTypeColor(
                                                        log?.updateType,
                                                    )}`}
                                                >
                                                    {log?.updateType}
                                                </span>
                                            </td>

                                            <td className="p-3">
                                                {log?.action}
                                            </td>

                                            <td className="p-3">
                                                <Link
                                                    to={`/admins/${log?.adminId?._id}/edit`}
                                                >
                                                    {log?.adminId?.name} ({" "}
                                                    {log?.adminId?.email})
                                                </Link>
                                            </td>

                                            <td className="p-3">
                                                {log?.resellerIds?.length}
                                            </td>

                                            <td className="p-3">
                                                {log?.affectedDocuments?.length}
                                            </td>

                                            <td className="p-3">
                                                {moment(log?.createdAt).format(
                                                    "DD MMM YYYY hh:mm A",
                                                )}
                                            </td>

                                            <td className="p-3">
                                                <button
                                                    onClick={() =>
                                                        setExpandedLog(
                                                            expandedLog ===
                                                                log?._id
                                                                ? null
                                                                : log?._id,
                                                        )
                                                    }
                                                    className="bg-transparent text-black px-3 py-1 rounded text-lg"
                                                >
                                                    {expandedLog ===
                                                    log?._id ? (
                                                        <FaEyeSlash />
                                                    ) : (
                                                        <FaEye />
                                                    )}
                                                </button>
                                            </td>
                                        </tr>

                                        {/* EXPANDED ROW */}
                                        {expandedLog === log?._id && (
                                            <tr className="border-b">
                                                <td
                                                    colSpan={8}
                                                    className="p-5 bg-gray-50"
                                                >
                                                    <div className="space-y-5">
                                                        {log?.affectedDocuments?.map(
                                                            (doc, docIndex) => (
                                                                <div
                                                                    key={
                                                                        docIndex
                                                                    }
                                                                    className="bg-white border rounded overflow-hidden"
                                                                >
                                                                    <div className="p-4 border-b bg-gray-100 flex justify-between">
                                                                        <Link
                                                                            to={`/b2b/${
                                                                                doc
                                                                                    ?.resellerId
                                                                                    ?._id
                                                                            }/details`}
                                                                        >
                                                                            <div className="flex gap-1 items-center">
                                                                                <h1 className="font-medium text-sm">
                                                                                    Reseller:{" "}
                                                                                    {
                                                                                        doc
                                                                                            ?.resellerId
                                                                                            ?.name
                                                                                    }

                                                                                    (
                                                                                    {
                                                                                        doc
                                                                                            ?.resellerId
                                                                                            ?.email
                                                                                    }

                                                                                    )
                                                                                </h1>
                                                                            </div>
                                                                        </Link>
                                                                        <div className="flex gap-1 items-center">
                                                                            <h1 className="font-medium text-sm flex items-center gap-1">
                                                                                Reference:{" "}
                                                                                {log?.referenceId ? (
                                                                                    isObjectId(
                                                                                        log?.referenceId,
                                                                                    ) ? (
                                                                                        <button
                                                                                            type="button"
                                                                                            onClick={(
                                                                                                e,
                                                                                            ) => {
                                                                                                e.stopPropagation();
                                                                                                openReferencePopup(
                                                                                                    e,
                                                                                                    log?.referenceId,
                                                                                                );
                                                                                            }}
                                                                                            className="text-blue-600 hover:text-blue-800 h-auto"
                                                                                        >
                                                                                            <MdOpenInNew />
                                                                                        </button>
                                                                                    ) : (
                                                                                        log?.referenceId?.toString()
                                                                                    )
                                                                                ) : (
                                                                                    <span className="text-gray-400 text-sm">
                                                                                        -
                                                                                    </span>
                                                                                )}
                                                                            </h1>
                                                                            {doc?.activity && (
                                                                                <h1 className="font-medium text-sm flex items-center gap-1 ml-2">
                                                                                    Activity:{" "}
                                                                                    {doc?.activity ? (
                                                                                        isObjectId(
                                                                                            doc?.activity,
                                                                                        ) ? (
                                                                                            <button
                                                                                                type="button"
                                                                                                onClick={(
                                                                                                    e,
                                                                                                ) => {
                                                                                                    e.stopPropagation();
                                                                                                    openReferencePopup(
                                                                                                        e,
                                                                                                        doc?.activity,
                                                                                                    );
                                                                                                }}
                                                                                                className="text-blue-600 hover:text-blue-800 h-auto"
                                                                                            >
                                                                                                <MdOpenInNew />
                                                                                            </button>
                                                                                        ) : (
                                                                                            doc?.activity?.toString()
                                                                                        )
                                                                                    ) : (
                                                                                        <span className="text-gray-400 text-sm">
                                                                                            -
                                                                                        </span>
                                                                                    )}
                                                                                </h1>
                                                                            )}
                                                                        </div>
                                                                        <Link
                                                                            to={`/b2b/${
                                                                                doc
                                                                                    ?.resellerId
                                                                                    ?._id
                                                                            }/special-markup`}
                                                                        >
                                                                            <div className="flex gap-1 items-center">
                                                                                <h1 className="font-medium text-sm">
                                                                                    Selected
                                                                                    Profile:{" "}
                                                                                    {
                                                                                        log
                                                                                            ?.selectedProfile
                                                                                            ?.name
                                                                                    }
                                                                                </h1>
                                                                            </div>
                                                                        </Link>
                                                                    </div>

                                                                    <div className="divide-y">
                                                                        {doc?.changedFields?.map(
                                                                            (
                                                                                field,
                                                                                fieldIndex,
                                                                            ) => {
                                                                                const renderValue =
                                                                                    (
                                                                                        value,
                                                                                        depth = 0,
                                                                                    ) => {
                                                                                        if (
                                                                                            value ===
                                                                                                null ||
                                                                                            value ===
                                                                                                undefined
                                                                                        ) {
                                                                                            return (
                                                                                                <span className="text-gray-400 text-sm">
                                                                                                    -
                                                                                                </span>
                                                                                            );
                                                                                        }

                                                                                        // BOOLEAN
                                                                                        if (
                                                                                            typeof value ===
                                                                                            "boolean"
                                                                                        ) {
                                                                                            return (
                                                                                                <span className="text-gray-800 break-all">
                                                                                                    {value ===
                                                                                                    "true"
                                                                                                        ? "Yes"
                                                                                                        : "No"}
                                                                                                </span>
                                                                                            );
                                                                                        }
                                                                                        if (
                                                                                            typeof value ===
                                                                                                "string" ||
                                                                                            typeof value ===
                                                                                                "number" ||
                                                                                            typeof value ===
                                                                                                "boolean"
                                                                                        ) {
                                                                                            return (
                                                                                                <span className="text-gray-800 break-all">
                                                                                                    {isObjectId(
                                                                                                        value,
                                                                                                    ) ? (
                                                                                                        <button
                                                                                                            type="button"
                                                                                                            onClick={(
                                                                                                                e,
                                                                                                            ) => {
                                                                                                                e.stopPropagation();
                                                                                                                openReferencePopup(
                                                                                                                    e,
                                                                                                                    value,
                                                                                                                );
                                                                                                            }}
                                                                                                            className="text-blue-600 hover:text-blue-800 h-auto"
                                                                                                        >
                                                                                                            <MdOpenInNew />
                                                                                                        </button>
                                                                                                    ) : (
                                                                                                        value.toString()
                                                                                                    )}
                                                                                                </span>
                                                                                            );
                                                                                        }

                                                                                        // MARKUP OBJECT
                                                                                        if (
                                                                                            value?.markup !==
                                                                                                undefined &&
                                                                                            value?.markupType
                                                                                        ) {
                                                                                            return (
                                                                                                <div className="flex items-center gap-2">
                                                                                                    <span className="font-semibold text-sm">
                                                                                                        {
                                                                                                            value.markup
                                                                                                        }
                                                                                                    </span>

                                                                                                    <span className="px-2 py-1 rounded-full text-[10px] bg-blue-100 text-blue-700 uppercase">
                                                                                                        {
                                                                                                            value.markupType
                                                                                                        }
                                                                                                    </span>
                                                                                                </div>
                                                                                            );
                                                                                        }

                                                                                        // TIME SLOT
                                                                                        if (
                                                                                            value?.fromTime &&
                                                                                            value?.toTime
                                                                                        ) {
                                                                                            return (
                                                                                                <div className="border rounded-lg bg-white p-3 space-y-3 shadow-sm">
                                                                                                    <div className="flex items-center justify-between border-b pb-2">
                                                                                                        <h1 className="font-medium text-sm text-gray-700">
                                                                                                            Time
                                                                                                            Slot
                                                                                                        </h1>

                                                                                                        <span className="text-xs text-gray-500">
                                                                                                            {
                                                                                                                value.fromTime
                                                                                                            }{" "}
                                                                                                            -{" "}
                                                                                                            {
                                                                                                                value.toTime
                                                                                                            }
                                                                                                        </span>
                                                                                                    </div>

                                                                                                    <div className="grid grid-cols-2 gap-3">
                                                                                                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                                                                                                            <div className="text-xs font-medium text-blue-700 mb-2">
                                                                                                                Adult
                                                                                                                Markup
                                                                                                            </div>

                                                                                                            {renderValue(
                                                                                                                value?.adultMarkup,
                                                                                                            )}
                                                                                                        </div>

                                                                                                        <div className="bg-pink-50 border border-pink-100 rounded-lg p-3">
                                                                                                            <div className="text-xs font-medium text-pink-700 mb-2">
                                                                                                                Child
                                                                                                                Markup
                                                                                                            </div>

                                                                                                            {renderValue(
                                                                                                                value?.childMarkup,
                                                                                                            )}
                                                                                                        </div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            );
                                                                                        }

                                                                                        // ARRAY
                                                                                        if (
                                                                                            Array.isArray(
                                                                                                value,
                                                                                            )
                                                                                        ) {
                                                                                            if (
                                                                                                value.length ===
                                                                                                0
                                                                                            ) {
                                                                                                return (
                                                                                                    <div className="text-gray-400 text-sm">
                                                                                                        No
                                                                                                        Data
                                                                                                    </div>
                                                                                                );
                                                                                            }

                                                                                            return (
                                                                                                <div className="space-y-3">
                                                                                                    {value.map(
                                                                                                        (
                                                                                                            item,
                                                                                                            idx,
                                                                                                        ) => (
                                                                                                            <div
                                                                                                                key={
                                                                                                                    idx
                                                                                                                }
                                                                                                                className="border rounded-lg bg-white p-3 shadow-sm"
                                                                                                            >
                                                                                                                <div className="flex items-center justify-between mb-3">
                                                                                                                    <span className="text-xs font-medium text-gray-500 uppercase">
                                                                                                                        Item
                                                                                                                        #
                                                                                                                        {idx +
                                                                                                                            1}
                                                                                                                    </span>
                                                                                                                </div>

                                                                                                                {renderValue(
                                                                                                                    item,
                                                                                                                    depth +
                                                                                                                        1,
                                                                                                                )}
                                                                                                            </div>
                                                                                                        ),
                                                                                                    )}
                                                                                                </div>
                                                                                            );
                                                                                        }

                                                                                        // HOTEL ROOM TYPE
                                                                                        if (
                                                                                            value?.roomTypeId
                                                                                        ) {
                                                                                            return (
                                                                                                <div className="grid grid-cols-2 gap-3">
                                                                                                    <div className="bg-gray-50 border rounded-lg p-3">
                                                                                                        <div className="text-xs text-gray-500 mb-1">
                                                                                                            Room
                                                                                                            Type
                                                                                                        </div>

                                                                                                        <div className="font-medium text-sm break-all">
                                                                                                            {
                                                                                                                value.roomTypeId
                                                                                                            }
                                                                                                        </div>
                                                                                                    </div>

                                                                                                    <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                                                                                                        <div className="text-xs text-green-700 mb-1">
                                                                                                            Markup
                                                                                                        </div>

                                                                                                        <div className="flex items-center gap-2">
                                                                                                            <span className="font-semibold">
                                                                                                                {
                                                                                                                    value.markup
                                                                                                                }
                                                                                                            </span>

                                                                                                            <span className="px-2 py-1 rounded-full text-[10px] bg-green-100 text-green-700 uppercase">
                                                                                                                {
                                                                                                                    value.markupType
                                                                                                                }
                                                                                                            </span>
                                                                                                        </div>
                                                                                                    </div>
                                                                                                </div>
                                                                                            );
                                                                                        }

                                                                                        // GENERIC OBJECT
                                                                                        if (
                                                                                            typeof value ===
                                                                                            "object"
                                                                                        ) {
                                                                                            return (
                                                                                                <div className="space-y-2">
                                                                                                    {Object.entries(
                                                                                                        value,
                                                                                                    )
                                                                                                        .filter(
                                                                                                            ([
                                                                                                                key,
                                                                                                            ]) =>
                                                                                                                ![
                                                                                                                    "__v",
                                                                                                                    "_id",
                                                                                                                    "createdAt",
                                                                                                                    "updatedAt",
                                                                                                                ].includes(
                                                                                                                    key,
                                                                                                                ),
                                                                                                        )
                                                                                                        .map(
                                                                                                            (
                                                                                                                [
                                                                                                                    key,
                                                                                                                    val,
                                                                                                                ],
                                                                                                                idx,
                                                                                                            ) => (
                                                                                                                <div
                                                                                                                    key={
                                                                                                                        idx
                                                                                                                    }
                                                                                                                    className="flex items-start gap-4 border-b border-dashed pb-2"
                                                                                                                >
                                                                                                                    <div className="min-w-[180px]">
                                                                                                                        <span className="text-xs font-semibold text-gray-500 capitalize">
                                                                                                                            {key
                                                                                                                                .replace(
                                                                                                                                    /([A-Z])/g,
                                                                                                                                    " $1",
                                                                                                                                )
                                                                                                                                .trim()}
                                                                                                                        </span>
                                                                                                                    </div>

                                                                                                                    <div className="flex-1 text-sm">
                                                                                                                        {isObjectId(
                                                                                                                            val,
                                                                                                                        ) ? (
                                                                                                                            <button
                                                                                                                                type="button"
                                                                                                                                onClick={(
                                                                                                                                    e,
                                                                                                                                ) => {
                                                                                                                                    e.stopPropagation();
                                                                                                                                    openReferencePopup(
                                                                                                                                        e,
                                                                                                                                        val,
                                                                                                                                    );
                                                                                                                                }}
                                                                                                                                className="text-blue-600 hover:text-blue-800 h-auto"
                                                                                                                            >
                                                                                                                                <MdOpenInNew />
                                                                                                                            </button>
                                                                                                                        ) : (
                                                                                                                            renderValue(
                                                                                                                                val,
                                                                                                                                depth +
                                                                                                                                    1,
                                                                                                                            )
                                                                                                                        )}
                                                                                                                    </div>
                                                                                                                </div>
                                                                                                            ),
                                                                                                        )}
                                                                                                </div>
                                                                                            );
                                                                                        }

                                                                                        return (
                                                                                            <span className="text-gray-700">
                                                                                                {JSON.stringify(
                                                                                                    value,
                                                                                                )}
                                                                                            </span>
                                                                                        );
                                                                                    };

                                                                                return (
                                                                                    <div
                                                                                        key={
                                                                                            fieldIndex
                                                                                        }
                                                                                        className="p-4"
                                                                                    >
                                                                                        {/* FIELD TITLE */}
                                                                                        <div className="mb-4">
                                                                                            <span className="bg-gray-200 text-xs px-3 py-1 rounded-full font-medium uppercase">
                                                                                                {
                                                                                                    field?.field
                                                                                                }
                                                                                            </span>
                                                                                        </div>

                                                                                        {/* COMPARE SECTION */}
                                                                                        <div className="grid grid-cols-2 gap-5">
                                                                                            {/* PREVIOUS VALUE */}
                                                                                            <div>
                                                                                                <div className="text-xs font-semibold text-red-600 mb-2 uppercase">
                                                                                                    Previous
                                                                                                    Value
                                                                                                </div>

                                                                                                <div
                                                                                                    id="sidebar"
                                                                                                    className="bg-red-50 border border-red-100 rounded-xl p-4 max-h-[500px] overflow-auto"
                                                                                                >
                                                                                                    {renderValue(
                                                                                                        field?.previousValue,
                                                                                                    )}
                                                                                                </div>
                                                                                            </div>

                                                                                            {/* CURRENT VALUE */}
                                                                                            <div>
                                                                                                <div className="text-xs font-semibold text-green-600 mb-2 uppercase">
                                                                                                    Current
                                                                                                    Value
                                                                                                </div>

                                                                                                <div
                                                                                                    id="sidebar"
                                                                                                    className="bg-green-50 border border-green-100 rounded-xl p-4 max-h-[500px] overflow-auto"
                                                                                                >
                                                                                                    {renderValue(
                                                                                                        field?.currentValue,
                                                                                                    )}
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                );
                                                                            },
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>

                        {referencePopup?.isOpen && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="fixed z-50"
                                style={{
                                    top: referencePopup.position.top,
                                    left: referencePopup.position.left,
                                }}
                            >
                                <div className="w-[280px] bg-white border rounded-xl shadow-2xl overflow-hidden">
                                    {/* HEADER */}
                                    <div className="px-4 py-3 border-b bg-gray-50">
                                        <h1 className="text-sm font-semibold text-gray-700">
                                            Reference Details
                                        </h1>
                                    </div>

                                    {/* BODY */}
                                    <div className="p-4">
                                        {referencePopup.loading ? (
                                            <div className="flex items-center gap-3 py-3">
                                                <div className="w-5 h-5 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>

                                                <span className="text-sm text-gray-500">
                                                    Fetching details...
                                                </span>
                                            </div>
                                        ) : !referencePopup.data ? (
                                            <div className="text-sm text-red-500">
                                                Unable to fetch details
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <div>
                                                    <div className="text-xs text-gray-500">
                                                        Type
                                                    </div>

                                                    <div className="font-medium text-sm">
                                                        {
                                                            referencePopup.data
                                                                ?.type
                                                        }
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs text-gray-500">
                                                        Name
                                                    </div>

                                                    <div className="font-medium text-sm break-words">
                                                        {
                                                            referencePopup.data
                                                                ?.name
                                                        }
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs text-gray-500">
                                                        ID
                                                    </div>

                                                    <div className="text-xs break-all text-gray-700">
                                                        {
                                                            referencePopup.data
                                                                ?._id
                                                        }
                                                    </div>
                                                </div>

                                                <div className="pt-2">
                                                    <Link
                                                        to={
                                                            referencePopup.data
                                                                ?.redirectUrl
                                                        }
                                                        className="inline-flex items-center gap-2 bg-[#002366] text-white px-3 py-2 rounded-lg text-sm hover:opacity-90"
                                                    >
                                                        <MdOpenInNew />
                                                        Open Details
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* PAGINATION */}
                        <div className="p-4">
                            <Pagination
                                limit={pagination?.limit}
                                skip={pagination?.skip}
                                total={totalLogs}
                                incOrDecSkip={(number) =>
                                    setPagination((prev) => {
                                        return {
                                            ...prev,
                                            skip: prev.skip + number,
                                        };
                                    })
                                }
                                updateSkip={(skip) =>
                                    setPagination((prev) => {
                                        return { ...prev, skip };
                                    })
                                }
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default B2BMarkupProfileAuditLogsPage;
