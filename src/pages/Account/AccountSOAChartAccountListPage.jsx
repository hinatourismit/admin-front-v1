import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";

import { PageLoader, Pagination, SelectDropdown } from "../../components";
import axios from "../../axios";
import AccountSOAListTable from "../../features/Accounts/componenets/AccountSOAListTable";
import { BsEye } from "react-icons/bs";

function AccountSOAChartAccountListPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [entries, setEntries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [vendors, setVendors] = useState([]);
    const [agents, setAgents] = useState([]);

    const [selectedAgent, setSelectedAgent] = useState("");
    const [selectedVendor, setSelectedVendor] = useState("");

    const { jwtToken } = useSelector((state) => state.admin);

    const [filters, setFilters] = useState({
        limit: 2,
        skip: 0,
        agent: "",
        vendor: "",
        totalEntries: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters({
            ...filters,
            [name]: value,
        });
    };

    useEffect(() => {
        const fetchLookups = async () => {
            try {
                const [vendorsRes, agentsRes] = await Promise.all([
                    axios.get("/vendor/all/list?limit=0", {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }),
                    axios.get("/resellers/all?limit=0", {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }),
                ]);
                setVendors(vendorsRes?.data?.vendors || []);
                setAgents(agentsRes?.data?.resellers || []);
            } catch (err) {
                setVendors([]);
                setAgents([]);
            }
        };
        fetchLookups();
    }, [jwtToken]);

    const fetchChartAccounst = async ({ skip } = {}) => {
        try {
            setIsLoading(true);
            const finalSkip = skip ?? filters.skip;

            const query = new URLSearchParams({
                skip: finalSkip,
                limit: filters.limit,
                dateFrom: filters.fromDate || "",
                dateTo: filters.toDate || "",
                productType: filters.productType || "all",
                agent: filters.agent || "",
                vendor: filters.vendor || "",
            }).toString();

            const res = await axios.get(`/account/soa/all?${query}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });

            setEntries(res.data.chartAccounts || []);

            setFilters((prev) => ({
                ...prev,
                totalEntries: res.data.totalCount || 0,
            }));

            setIsLoading(false);
        } catch (error) {
            console.error(error);
            setIsLoading(false);
        }
    };

    const clearFilters = () => {
        setSelectedAgent("");
        setSelectedVendor("");

        setFilters({
            limit: 10,
            skip: 0,
            agent: "",
            vendor: "",
            totalEntries: 0,
        });
    };

    useEffect(() => {
        const skipFromUrl = Number(searchParams.get("skip")) || 0;
        setFilters((prev) => ({ ...prev, skip: skipFromUrl }));
        fetchChartAccounst({ ...filters, skip: skipFromUrl });
    }, [searchParams]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">SOA</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <span> SOA</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Chart Of Accounts</h1>
                        <div className="flex items-center justify-between gap-5">
                            {/* <button
                className="px-3 bg-[#299cdb] flex items-center justify-center gap-[10px]"
                onClick={handleDownload}
              >
                <FiDownload /> Download
              </button> */}
                            {/* <Link to={`add`}>
                                <button
                                    className="w-[160px] bg-orange-500"
                                    // onClick={() => setIsAddA2AModalOpen(true)}
                                >
                                    + Add
                                </button>
                            </Link> */}
                        </div>{" "}
                    </div>

                    <form
                        className="grid grid-cols-8 items-end gap-4 border-b border-dashed p-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            fetchChartAccounst({ ...filters });
                        }}
                    >
                        <div className="col-span-2">
                            <label htmlFor="">Agent</label>
                            <div className="w-full">
                                <SelectDropdown
                                    data={agents}
                                    valueName="_id"
                                    displayName="name"
                                    placeholder="Search..."
                                    selectedData={selectedAgent}
                                    bracketValue={"agentCode"}
                                    setSelectedData={(val) => {
                                        setSelectedAgent(val);
                                        setFilters((prev) => ({
                                            ...prev,
                                            agent: val,
                                        }));
                                    }}
                                />
                            </div>
                        </div>
                        <div className="col-span-2">
                            <label htmlFor="">Vendor</label>
                            <div className="w-full">
                                <SelectDropdown
                                    data={vendors}
                                    valueName="_id"
                                    displayName="name"
                                    placeholder="Search..."
                                    bracketValue={"vendorCode"}
                                    selectedData={selectedVendor}
                                    setSelectedData={(val) => {
                                        setSelectedVendor(val);
                                        setFilters((prev) => ({
                                            ...prev,
                                            vendor: val,
                                        }));
                                    }}
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="">Limit</label>
                            <select
                                id=""
                                name="limit"
                                value={filters.limit}
                                onChange={handleChange}
                            >
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                            </select>
                        </div>
                        <button className="flex items-center justify-center gap-[10px]">
                            <BiFilter /> Filter
                        </button>
                        <button
                            className="bg-slate-200 text-textColor"
                            onClick={clearFilters}
                            type="button"
                        >
                            Clear
                        </button>
                    </form>

                    {isLoading ? (
                        <PageLoader />
                    ) : entries?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Chart of Accounts found
                            </span>
                        </div>
                    ) : (
                        <div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Name{" "}
                                            </th>
                                            <th className="font-[500] p-3">
                                                Running Balance
                                            </th>
                                            <th className="font-[500] p-3">
                                                View
                                            </th>{" "}
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {entries?.map((entry, index) => (
                                            <>
                                                <tr
                                                    key={index}
                                                    className="border-b border-tableBorderColor"
                                                >
                                                    <td className="p-3 uppercase">
                                                        {" "}
                                                        {entry?.name}
                                                    </td>{" "}
                                                    <td className="p-3">
                                                        {" "}
                                                        {entry?.runningBalance?.toFixed(
                                                            2
                                                        )}
                                                    </td>{" "}
                                                    <td>
                                                        <Link
                                                            to={`${entry._id}`}
                                                        >
                                                            <button className="h-auto bg-transparent text-green-500 text-xl">
                                                                <BsEye />
                                                            </button>
                                                        </Link>
                                                    </td>
                                                </tr>{" "}
                                            </>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-4">
                                <Pagination
                                    limit={filters?.limit}
                                    skip={filters?.skip}
                                    total={filters?.totalEntries}
                                    incOrDecSkip={(number) => {
                                        setSearchParams((prev) => {
                                            const params = Object.fromEntries(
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
                                            const params = Object.fromEntries(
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
        </div>
    );
}

export default AccountSOAChartAccountListPage;
