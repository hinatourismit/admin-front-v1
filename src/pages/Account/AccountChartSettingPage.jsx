import React, { useEffect, useState } from "react";
import { BiEditAlt } from "react-icons/bi";
import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";
import AccountSettingModal from "../../features/Accounts/componenets/AccountSettingModal";

export default function AccountChartSettingPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [accountChart, setAccountChart] = useState([]);
    const [groups, setGroups] = useState([]);

    const [accCharts, setAccCharts] = useState([]);
    const [selectedSettings, setSelectedSettings] = useState();
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalChartAccounts: 0,
        searchQuery: "",
    });

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchAccountChart = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/account/chart-settings/all?skip=${filters.skip}&limit=${filters.limit}&searchQuery=${filters.searchQuery}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const res = await axios.get(
                `/account/chart-settings/account/all?skip=${filters.skip}&limit=${filters.limit}&searchQuery=${filters.searchQuery}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setAccCharts(res.data.chartAccounts);
            setGroups(res.data.groups);
            setAccountChart(response?.data);

            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAccountChart();
    }, [filters.skip, filters.limit]);

    console.log(accountChart, "AccountChart");

    return (
        <>
            <div>
                <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                    <h1 className="font-[600] text-[15px] uppercase">
                        Accounts Settings
                    </h1>
                    <div className="text-sm text-grayColor">
                        <Link to="/" className="text-textColor">
                            Dashboard{" "}
                        </Link>
                        <span>{">"} </span>
                        <span> Accounts Settings</span>
                    </div>
                </div>

                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium"> Accounts Settings</h1>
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
                                </form>
                                {/* <Link to="add">
                                <button className="px-3">
                                    + Add Account GlCode
                                </button>
                            </Link> */}
                            </div>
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
                                            <th className="font-[500] p-3">
                                                {" "}
                                                Config Name
                                            </th>{" "}
                                            <th className="font-[500] p-3">
                                                {" "}
                                                Config Type
                                            </th>{" "}
                                            <th className="font-[500] p-3">
                                                Description
                                            </th>
                                            <th className="font-[500] p-3">
                                                {" "}
                                                Config Code
                                            </th>
                                            <th className="font-[500] p-3">
                                                Account
                                            </th>
                                            <th className="font-[500] p-3">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {accountChart?.map(
                                            (accChart, index) => {
                                                return (
                                                    <tr
                                                        key={index}
                                                        className="border-b border-tableBorderColor"
                                                    >
                                                        <td className="p-3 uppercase">
                                                            {
                                                                accChart?.configName
                                                            }
                                                        </td>{" "}
                                                        <td className="p-3 uppercase">
                                                            {accChart?.type}
                                                        </td>{" "}
                                                        <td className="p-3 ">
                                                            {
                                                                accChart?.description
                                                            }
                                                        </td>
                                                        <td className="p-3 uppercase">
                                                            {" "}
                                                            {
                                                                accChart?.configNumber
                                                            }
                                                        </td>{" "}
                                                        <td className="p-3 uppercase">
                                                            {" "}
                                                            {
                                                                accChart
                                                                    ?.account
                                                                    ?.name
                                                            }
                                                        </td>
                                                        <td className="p-3">
                                                            <div className="flex gap-[10px]">
                                                                <button
                                                                    className="h-auto bg-transparent text-green-500 text-xl"
                                                                    onClick={(
                                                                        e
                                                                    ) => {
                                                                        setSelectedSettings(
                                                                            accChart
                                                                        );
                                                                        setIsModalOpen(
                                                                            true
                                                                        );
                                                                    }}
                                                                >
                                                                    <BiEditAlt />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            }
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {isModalOpen ? (
                <AccountSettingModal
                    selectedSettings={selectedSettings}
                    // configName={accChart?.configName}
                    // configNumber={accChart?.configNumber}
                    // index={index}
                    setAccountChart={setAccountChart}
                    setIsModalOpen={setIsModalOpen}
                    chartAccounts={accCharts}
                    groups={groups}
               
                />
            ) : null}
        </>
    );
}
