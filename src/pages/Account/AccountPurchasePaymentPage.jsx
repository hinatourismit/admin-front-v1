import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";
import { FiDownload } from "react-icons/fi";

import { PageLoader } from "../../components";
import axios from "../../axios";
import CashBookEntriesTable from "../../features/Accounts/componenets/CashBookEntriesTable";
import PaymentBookTable from "../../features/Accounts/componenets/PaymentBookTable";
import UploadModal from "./UploadModal";

function AccountPurchasePaymentPage() {
    const [entries, setEntries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [reload, setReload] = useState(false);

    const [filters, setFilters] = useState({
        limit: 10,
        skip: 0,
        fromDate: "",
        toDate: "",
        type: "purchase",
        totalEntries: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters({
            ...filters,
            [name]: value,
        });
    };

    const fetchCashBookEntries = async ({ ...filters }) => {
        try {
            setIsLoading(true);
            let searchQuery = `skip=${filters.skip}&limit=${filters.limit}&fromDate=${filters.fromDate}&toDate=${filters.toDate}&type=${filters.type}`;
            const fetchEntries = await axios.get(
                `/account/purchase-payment/list/all?${searchQuery}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setEntries(fetchEntries?.data?.manualPayments);
            setFilters({
                ...filters,
                totalEntries: fetchEntries?.data?.totalManualPayments,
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

        fetchCashBookEntries({
            skip: 0,
            limit: 10,
            type: "",
            fromDate: "",
            toDate: "",
        });
    };

    useEffect(() => {
        fetchCashBookEntries({ ...filters });
    }, [filters.skip, reload]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Purchase Payment
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Purchase Payment</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">All Purchase Payment</h1>
                        <div className="flex items-center justify-between gap-5">
                            {/* <button
                className="px-3 bg-[#299cdb] flex items-center justify-center gap-[10px]"
                onClick={handleDownload}
              >
                <FiDownload /> Download
              </button> */}
                            <button
                                onClick={() => setIsUploadModalOpen(true)}
                                className="w-[140px]"
                            >
                                Import +
                            </button>
                            {/* <button
                                className="px-3 bg-[#299cdb] flex items-center justify-center gap-[10px]"
                                // onClick={handleDownload}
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

                    <form
                        className="grid grid-cols-7 items-end gap-4 border-b border-dashed p-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            fetchCashBookEntries({ ...filters });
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
                    </form>

                    {isLoading ? (
                        <PageLoader />
                    ) : entries?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Purchase Payment Entries found
                            </span>
                        </div>
                    ) : (
                        <PaymentBookTable
                            entries={entries}
                            filters={filters}
                            setFilters={setFilters}
                        />
                    )}
                </div>
            </div>
            {isUploadModalOpen && (
                <UploadModal
                    setIsUploadModalOpen={setIsUploadModalOpen}
                    setReload={setReload}
                    type={"purchase-payment"}
                />
            )}
        </div>
    );
}

export default AccountPurchasePaymentPage;
