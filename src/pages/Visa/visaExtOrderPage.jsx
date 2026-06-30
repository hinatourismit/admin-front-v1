import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { BtnLoader, PageLoader, Pagination } from "../../components";
import { B2bHotelReservationSingleRow } from "../../features/Hotels";
import axios from "../../axios";
import { BiFilter } from "react-icons/bi";
import { FiDownload } from "react-icons/fi";
import UploadExistingVisaModal from "./uploadExtVisaModal";
import VisaExtOrderSingleRow from "./visaExtOrderSinglePage.jsx";

function VisaExternalOrderPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [visaOrders, setVisaOrders] = useState([]);
    const [isUploadTicketModalOpen, setIsUploadTicketModalOpen] =
        useState(false);

    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalVisaOrders: 0,
        referenceNo: "",
        agent: "",
        vendor: "",
        status: "",
        extOrderId: "",
    });
    const [reload, setReload] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const clearFilters = () => {
        setFilters((prev) => {
            return {
                ...prev,
                skip: 0,
                limit: 10,
                referenceNo: "",
                agent: "",
                vendor: "",
                status: "",
                extOrderId: "",
            };
        });
        fetchVisaOrders({
            skip: 0,
            limit: 10,
            referenceNo: "",
            agent: "",
            vendor: "",
            status: "",
            extOrderId: "",
        });
    };

    const fetchVisaOrders = async ({ ...filters }) => {
        try {
            console.log("fetching orders...");
            setIsLoading(true);
            const response = await axios.get(
                `/visa/external/orders?skip=${filters.skip}&limit=${filters.limit}&referenceNo=${filters.referenceNo}&extOrderId=${filters.extOrderId}&agent=${filters.agent}&vendor=${filters.vendor}&status=${filters.status}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setVisaOrders(response?.data?.orders || []);
            setFilters((prev) => {
                return {
                    ...prev,
                    totalVisaOrders: response?.data?.totalOrders,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchVisaOrders({ ...filters });
    }, [filters.skip, reload]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    External Visa Orders
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/visa" className="text-textColor">
                        Visa
                    </Link>
                    <span>{">"} </span>
                    <span>Orders</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">
                            All External Visa Orders
                        </h1>
                        <div className="flex items-center gap-[10px]">
                            <button
                                onClick={() => setIsUploadTicketModalOpen(true)}
                                className="w-[140px]"
                            >
                                Upload Visa +
                            </button>
                            {/* <button
                                className="px-3 bg-[#299cdb] flex items-center justify-center gap-[10px]"
                                // onClick={handleDownload}
                            >
                                <FiDownload /> Download
                            </button> */}
                        </div>
                    </div>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (filters.skip !== 0) {
                                setFilters({ ...filters, skip: 0 });
                            } else {
                                fetchVisaOrders({ ...filters });
                            }
                        }}
                        className="grid grid-cols-8 items-end gap-4 border-b border-dashed p-4"
                    >
                        <div className="">
                            <label htmlFor="">Reference Number</label>
                            <input
                                type="text"
                                placeholder="Search Reference No."
                                name="referenceNo"
                                value={filters.referenceNo || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="">
                            <label htmlFor="">Order ID</label>
                            <input
                                type="text"
                                placeholder="Search Order ID."
                                name="extOrderId"
                                value={filters.extOrderId || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="">
                            <label htmlFor="">Agent</label>
                            <input
                                type="text"
                                placeholder="Search agent..."
                                name="agent"
                                value={filters.agent || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="">
                            <label htmlFor="">Vendor</label>
                            <input
                                type="text"
                                placeholder="Search vendor..."
                                name="vendor"
                                value={filters.vendor || ""}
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
                                <option value="">All</option>
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                            </select>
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
                    ) : !visaOrders || visaOrders?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Orders Found
                            </span>
                        </div>
                    ) : (
                        <div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Ref. No.
                                            </th>
                                            <th className="font-[500] p-3">
                                                Type
                                            </th>
                                            <th className="font-[500] p-3">
                                                Ext Order ID
                                            </th>
                                            <th className="font-[500] p-3">
                                                Reseller
                                            </th>
                                            <th className="font-[500] p-3">
                                                Vendor
                                            </th>
                                            <th className="font-[500] p-3">
                                                Status
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {visaOrders?.map((order, index) => {
                                            return (
                                                <VisaExtOrderSingleRow
                                                    key={index}
                                                    order={order}
                                                />
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-4">
                                <Pagination
                                    limit={filters?.limit}
                                    skip={filters?.skip}
                                    total={filters?.totalVisaOrders}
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

            {isUploadTicketModalOpen && (
                <UploadExistingVisaModal
                    setIsUploadTicketModalOpen={setIsUploadTicketModalOpen}
                    setReload={setReload}
                />
            )}
        </div>
    );
}

export default VisaExternalOrderPage;
