import React, { useEffect, useState } from "react";
import axios from "../../../axios";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { PageLoader, Pagination } from "../../../components";
import { formatDate } from "../../../utils";
import { BiEditAlt } from "react-icons/bi";

export default function AlertChannels() {
    const [channels, setChannels] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalAdminRoles: 0,
        searchQuery: "",
    });

    useEffect(() => {
        setIsLoading(true);
        axios
            .get(
                `/alert/channels/all?skip=${filters.skip}&limit=${filters.limit}&searchQuery=${filters.searchQuery}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            )
            .then((response) => {
                setChannels(response.data?.channels);
                setFilters((prev) => {
                    {
                        return {
                            ...prev,
                            totalAdminRoles: response?.data?.totalCount,
                        };
                    }
                });
                setIsLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching alert channels:", error);
                setIsLoading(false);
            });
    }, [filters.skip, filters.limit]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Alert Channels
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/admins" className="text-textColor">
                        Alert{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Channels</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">All Alert Channels</h1>
                        <div className="flex items-center gap-3">
                            {/* <form
                                   onSubmit={(e) => {
                                       e.preventDefault();
                                       if (filters?.skip !== 0) {
                                           setFilters((prev) => {
                                               return {
                                                   ...prev,
                                                   skip: 0,
                                               };
                                           });
                                       } else {
                                           fetchAdminRoles();
                                       }
                                   }}
                                   className="flex items-center gap-3"
                               >
                                   <input
                                       type="text"
                                       placeholder="Search here..."
                                       onChange={(e) => {
                                           setFilters((prev) => {
                                               return {
                                                   ...prev,
                                                   searchQuery: e.target.value,
                                               };
                                           });
                                       }}
                                       value={filters.searchQuery || ""}
                                   />
                                   <button
                                       type="submit"
                                       className="px-3 bg-primaryColor"
                                   >
                                       Search
                                   </button>
                               </form> */}
                            <Link to="add">
                                <button className="px-3">+ Add Channel</button>
                            </Link>
                        </div>
                    </div>
                    {isLoading ? (
                        <PageLoader />
                    ) : channels?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Alert Channels Found
                            </span>
                        </div>
                    ) : (
                        <div>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        <th className="font-[500] p-3">
                                            Event Type
                                        </th>
                                        <th className="font-[500] p-3">
                                            Templates
                                        </th>
                                        <th className="font-[500] p-3">
                                            Status
                                        </th>
                                        <th className="font-[500] p-3">
                                            Created At
                                        </th>
                                        <th className="font-[500] p-3">
                                            Last Updated
                                        </th>

                                        <th className="font-[500] p-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {channels?.map((c) => {
                                        return (
                                            <tr
                                                key={c?._id}
                                                className="border-b border-tableBorderColor"
                                            >
                                                <td className="p-3 capitalize">
                                                    {c?.type.replace("-", " ")}
                                                </td>
                                                <td className="p-3">
                                                    {c?.templates.length}
                                                </td>
                                                <td className="p-3">
                                                    <span
                                                        className={`px-1 rounded text-[13px] ${
                                                            c?.isActive
                                                                ? "text-green-600 bg-green-100"
                                                                : "text-red-600 bg-red-100"
                                                        }`}
                                                    >
                                                        {c?.isActive
                                                            ? "Active"
                                                            : "Inactive"}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    {formatDate(
                                                        c?.createdAt,
                                                        true
                                                    )}
                                                </td>
                                                <td className="p-3">
                                                    {formatDate(
                                                        c?.updatedAt,
                                                        true
                                                    )}
                                                </td>

                                                <td className="p-3">
                                                    <div className="flex gap-[10px]">
                                                        {/* <button
                                                            className="h-auto bg-transparent text-red-500 text-xl"
                                                            onClick={() =>
                                                                deleteAdminRole(
                                                                    c?._id
                                                                )
                                                            }
                                                        >
                                                            <MdDelete />
                                                        </button> */}
                                                        <Link
                                                            to={`edit/${c?._id}`}
                                                        >
                                                            <button className="h-auto bg-transparent text-green-500 text-xl">
                                                                <BiEditAlt />
                                                            </button>
                                                        </Link>
                                                    </div>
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
                                    total={filters?.totalCount}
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
                </div>
            </div>
        </div>
    );
}
