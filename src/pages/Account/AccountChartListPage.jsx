import React, { useEffect, useState } from "react";
import { BiEditAlt, BiFilter } from "react-icons/bi";
import { BsEyeFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";
import { BsBank2 } from "react-icons/bs";
export default function AccountChartListPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [accountChart, setAccountChart] = useState([]);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalChartAccounts: 0,
        searchQuery: "",
        status: "active",
    });

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchAccountChart = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/account/chart/all?skip=${filters.skip}&limit=${filters.limit}&searchQuery=${filters.searchQuery}&status=${filters.status}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            console.log(response?.data?.chartAccounts);

            setAccountChart(response?.data?.chartAccounts);
            setFilters((prev) => {
                return {
                    ...prev,
                    totalChartAccounts: response?.data?.totalChartAccounts,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAccountChart();
    }, [filters.skip, filters.limit]);

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    console.log(accountChart, "AccountChart");

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Chart Of Accounts
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span> Chart Of Accounts</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium"> Chart Of Accounts</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <form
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
                                    fetchAccountChart();
                                }
                            }}
                            className="grid grid-cols-7 items-end gap-4 border-b border-dashed p-4"
                        >
                            <div>
                                <label htmlFor="">Search</label>
                                <input
                                    type="text"
                                    placeholder="Search here..."
                                    name="searchQuery"
                                    value={filters.searchQuery || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Status</label>
                                <select
                                    name="status"
                                    id=""
                                    value={filters.status || ""}
                                    onChange={handleChange}
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="all">All</option>
                                </select>
                            </div>
                            <button className="flex items-center justify-center gap-[10px]">
                                <BiFilter /> Filter
                            </button>
                        </form>
                        {/* <Link to="add">
                                <button className="px-3">
                                    + Add Account GlCode
                                </button>
                            </Link> */}
                    </div>
                    {isLoading ? (
                        <PageLoader />
                    ) : accountChart?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Account Found
                            </span>
                        </div>
                    ) : (
                        <div>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        <th className="font-[500] p-3">Name</th>
                                        <th className="font-[500] p-3">
                                            Short Code
                                        </th>
                                        <th className="font-[500] p-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {accountChart?.map((accChart, index) => {
                                        return (
                                            <tr
                                                key={index}
                                                className="border-b border-tableBorderColor"
                                            >
                                                <td className="p-3 uppercase">
                                                    {accChart?.name}
                                                </td>
                                                <td className="p-3 uppercase">
                                                    {" "}
                                                    {accChart?.code}
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex gap-[10px]">
                                                        {/* <Link
                                                            to={`${accChart?._id}/terminal`}
                                                        >
                                                            <button className="h-auto bg-transparent text-green-500 text-xl">
                                                                <BsEyeFill />
                                                            </button>
                                                        </Link> */}
                                                        {/* <button
                              className="h-auto bg-transparent text-red-500 text-xl"
                              onClick={() => deleteAccountChart(accChart?._id)}
                            >
                              <MdDelete />
                            </button> */}
                                                        {/* <Link
                                                            to={`${accChart?._id}/edit`}
                                                        >
                                                            <button className="h-auto bg-transparent text-green-500 text-xl">
                                                                <BiEditAlt />
                                                            </button>
                                                        </Link> */}
                                                        <Link
                                                            to={`/accounts/chart/statement/${accChart?._id}`}
                                                        >
                                                            <button className="h-auto bg-transparent text-black text-xl">
                                                                <BsBank2 />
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
                                    total={filters?.totalChartAccounts}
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
