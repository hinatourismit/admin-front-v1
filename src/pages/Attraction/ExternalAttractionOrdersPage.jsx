import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";

import { PageLoader, Pagination } from "../../components";
import axios from "../../axios";
import { BsEye } from "react-icons/bs";
import { formatDate } from "../../utils";

function ExternalAttractionOrdersPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [entries, setEntries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);

    const [filters, setFilters] = useState({
        limit: 10,
        skip: 0,
        fromDate: "",
        toDate: "",
        type: "sales",
        totalEntries: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters({
            ...filters,
            [name]: value,
        });
    };

    const fetchExtAttOrders = async ({ ...filters }) => {
        try {
            setIsLoading(true);
            let searchQuery = `skip=${filters.skip}&limit=${filters.limit}&fromDate=${filters.fromDate}&toDate=${filters.toDate}&type=${filters.type}`;
            const fetchEntries = await axios.get(
                `/attractions/orders/external/all?${searchQuery}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setEntries(fetchEntries?.data?.extAttractionOrders);
            setFilters({
                ...filters,
                totalEntries: fetchEntries?.data?.totalExtAttractionOrders,
            });
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.log(error);
        }
    };

    const clearFilters = () => {
        setFilters((prev) => {
            return {
                ...prev,
                skip: 0,
                limit: 10,
                toDate: "",
                fromDate: "",
                type: "",
            };
        });

        fetchExtAttOrders({
            skip: 0,
            limit: 10,
            type: "",
            fromDate: "",
            toDate: "",
        });
    };

    useEffect(() => {
        const skipFromUrl = Number(searchParams.get("skip")) || 0;
        setFilters((prev) => ({ ...prev, skip: skipFromUrl }));
        fetchExtAttOrders({ ...filters, skip: skipFromUrl });
    }, [searchParams]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    External Attraction Orders
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <span> Attractions</span>
                    <span>{">"} </span>
                    <span> Attractions Orders</span>
                    <span>{">"} </span>
                    <span> External Attraction Orders</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">External Orders</h1>
                        <div className="flex items-center justify-between gap-5">
                            {/* <button
                className="px-3 bg-[#299cdb] flex items-center justify-center gap-[10px]"
                onClick={handleDownload}
              >
                <FiDownload /> Download
              </button> */}
                            <Link to={`add`}>
                                <button
                                    className="w-[160px] bg-orange-500"
                                    // onClick={() => setIsAddA2AModalOpen(true)}
                                >
                                    + Add
                                </button>
                            </Link>
                        </div>{" "}
                    </div>

                    {/* <form
                        className="grid grid-cols-7 items-end gap-4 border-b border-dashed p-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            fetchExtAttOrders({ ...filters });
                        }}
                    >
                        <div>
                            <label htmlFor="">Date From</label>
                            <input
                                type="date"
                                name="fromDate"
                                value={filters.fromDate || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="">Date To</label>
                            <input
                                type="date"
                                name="toDate"
                                value={filters.toDate || ""}
                                onChange={handleChange}
                            />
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
                    </form> */}

                    {isLoading ? (
                        <PageLoader />
                    ) : entries?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Entries found
                            </span>
                        </div>
                    ) : (
                        <Table
                            entries={entries}
                            filters={filters}
                            setFilters={setFilters}
                            setSearchParams={setSearchParams}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

function Table({ entries, filters, setFilters, setSearchParams }) {
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Reference No </th>
                            <th className="font-[500] p-3">Vendor </th>
                            <th className="font-[500] p-3">Agent </th>
                            <th className="font-[500] p-3">Cost </th>
                            <th className="font-[500] p-3">Selling Price </th>
                            <th className="font-[500] p-3">View</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {entries?.map((entry, index) => {
                            return (
                                <tr
                                    key={index}
                                    className="border-b border-tableBorderColor"
                                >
                                    {" "}
                                    <td className="p-3 capitalize">
                                        {entry?.referenceNo}
                                    </td>
                                    <td className="p-3 capitalize">
                                        <span>{entry?.vendor?.name}</span>
                                    </td>
                                    <td className="p-3 capitalize">
                                        <span>{entry?.agent?.name}</span>
                                    </td>
                                    <td className="p-3 capitalize">
                                        <span>{entry?.activityTotalCost}</span>
                                    </td>
                                    <td className="p-3 capitalize">
                                        <span>{entry?.activityTotalPrice}</span>
                                    </td>
                                    <td>
                                        <div className="flex gap-[10px]">
                                            <Link to={`${entry?._id}`}>
                                                <button className="h-auto bg-transparent text-green-500 text-xl">
                                                    <BsEye />
                                                </button>
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            {/* {isModal && (
                <InventoryPurchaseModal
                    selectedTransaction={selectedTransaction}
                    setIsModal={setIsModal}
                />
            )} */}

            <div className="p-4">
                <Pagination
                    limit={filters?.limit}
                    skip={filters?.skip}
                    total={filters?.totalEntries}
                    incOrDecSkip={(number) => {
                        setSearchParams((prev) => {
                            const params = Object.fromEntries(prev.entries());
                            return { ...params, skip: filters.skip + number };
                        });
                    }}
                    updateSkip={(skip) => {
                        setSearchParams((prev) => {
                            const params = Object.fromEntries(prev.entries());
                            return { ...params, skip };
                        });
                    }}
                />
            </div>
        </div>
    );
}

export default ExternalAttractionOrdersPage;
