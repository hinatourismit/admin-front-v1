import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams} from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";
import { formatDate } from "../../utils";
import { BiEditAlt } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { BsEyeFill } from "react-icons/bs";
import { AiFillEyeInvisible } from "react-icons/ai";
import SalesRepresentativeResellerModal from "../../features/SalesRepresentative/SalesRepresentativeResellerModal";

export default function SalesRepresentativeGroupListingPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [groups, setGroups] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalgroups: 0,
    });
    const [isModal, setIsModal] = useState(false);
    const { id } = useParams();

    const { jwtToken } = useSelector((state) => state.admin);
    const [selectedListId, setSelectedListId] = useState("");

    const fetchgroups = async ({ skip } = {}) => {
        try {
            setIsLoading(true);
             const finalSkip = skip ?? filters.skip;
            const response = await axios.get(
                `/access/group/all?skip=${finalSkip}&limit=${filters?.limit}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setGroups(response.data?.groups);
            setFilters((prev) => {
                return {
                    ...prev,
                    totalgroups: response.data?.totalGroups,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        const skipFromUrl = Number(searchParams.get("skip")) || 0;
        setFilters((prev) => ({ ...prev, skip: skipFromUrl }));
        fetchgroups({ skip: skipFromUrl });
    }, [searchParams]);

    const deleteGroup = async (id) => {
        try {
            const isConfirm = window.confirm("Are you sure to delete?");
            if (isConfirm) {
                await axios.delete(`/access/group/delete/${id}`, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });

                const filtered = groups.filter((group) => {
                    return group?._id !== id;
                });
                setGroups(filtered);
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Sales Representative Groups
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/sales-representative" className="text-textColor">
                        Sales-representative
                    </Link>
                    <span>{">"} </span>
                </div>
            </div>

            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">
                                Sales Representative Groups
                            </h1>
                            <Link to={`add`}>
                                <button className="px-3">+ Add</button>
                            </Link>
                        </div>
                        {groups?.length < 1 ? (
                            <div className="p-6 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No groups found
                                </span>
                            </div>
                        ) : (
                            <div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Name
                                            </th>
                                            <th className="font-[500] p-3">
                                                View
                                            </th>
                                            <th className="font-[500] p-3">
                                                Created Date
                                            </th>
                                            <th className="font-[500] p-3"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {groups?.map((group, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="border-b border-tableBorderColor"
                                                >
                                                    <td className="p-3">
                                                        {group?.name}
                                                    </td>
                                                    <td className="p-3 capitalize">
                                                        <button
                                                            className="h-auto bg-transparent text-green-500 text-xl"
                                                            onClick={() => {
                                                                setSelectedListId(
                                                                    group?._id
                                                                );
                                                                setIsModal(
                                                                    true
                                                                );
                                                            }}
                                                        >
                                                            <BsEyeFill />
                                                        </button>{" "}
                                                    </td>

                                                    <td className="p-3">
                                                        {formatDate(
                                                            group?.createdAt
                                                        )}
                                                    </td>
                                                    <td className="p-3">
                                                        <div className="flex gap-[10px]">
                                                            <button
                                                                className="h-auto bg-transparent text-red-500 text-xl"
                                                                onClick={() =>
                                                                    deleteGroup(
                                                                        group?._id
                                                                    )
                                                                }
                                                            >
                                                                <MdDelete />
                                                            </button>
                                                            {/* <button
                                                                className={`${
                                                                    group.isActive
                                                                        ? `text-green-500`
                                                                        : `text-red-500`
                                                                } h-auto bg-transparent  text-xl`}
                                                                onClick={() =>
                                                                    activationgroup(
                                                                        {
                                                                            id: group?._id,
                                                                            status: !group.isActive,
                                                                        }
                                                                    )
                                                                }
                                                            >
                                                                {group.isActive ? (
                                                                    <BsEyeFill />
                                                                ) : (
                                                                    <AiFillEyeInvisible />
                                                                )}
                                                            </button> */}
                                                            <Link
                                                                to={`${group?._id}/edit`}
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
                                        total={filters?.totalgroups}
                                        incOrDecSkip={(number) => {
                                            setSearchParams((prev) => {
                                                const params =
                                                    Object.fromEntries(
                                                        prev.entries(),
                                                    );
                                                return {
                                                    ...params,
                                                    skip: filters.skip + number,
                                                };
                                            });
                                        }}
                                        updateSkip={(skip) => {
                                            setSearchParams((prev) => {
                                                const params =
                                                    Object.fromEntries(
                                                        prev.entries(),
                                                    );
                                                return { ...params, skip };
                                            });
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {isModal && (
                <SalesRepresentativeResellerModal
                    setIsModal={setIsModal}
                    selectedListId={selectedListId}
                />
            )}
        </div>
    );
}
