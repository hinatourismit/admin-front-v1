import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";

import { BtnLoader, PageLoader, SelectDropdown } from "../../components";
import axios from "../../axios";
import AccountSOAListTable from "../../features/Accounts/componenets/AccountSOAListTable";
import { FiDownload } from "react-icons/fi";

function AccountSOAListPage() {
    const [entries, setEntries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isPdfLoading, setIsPdfLoading] = useState(false);
    const [isExcelLoading, setIsExcelLoading] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);

    const { id } = useParams();

    const [filters, setFilters] = useState({
        limit: 10,
        skip: 0,
        fromDate: "",
        toDate: "",
        productType: "",
        totalEntries: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters({
            ...filters,
            [name]: value,
        });
    };

    const fetchSOAList = async () => {
        try {
            setIsLoading(true);

            const query = new URLSearchParams({
                skip: filters.skip,
                limit: filters.limit,
                dateFrom: filters.fromDate || "",
                dateTo: filters.toDate || "",
                productType: filters.productType || "all",
            }).toString();

            const res = await axios.get(`/account/soa/${id}?${query}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });

            setEntries(res.data.soaList || []);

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

    const downloadSoaExcel = async (filters) => {
        try {
            setIsExcelLoading(true);

            const query = new URLSearchParams({
                skip: filters.skip,
                limit: filters.limit,
                dateFrom: filters.fromDate || "",
                dateTo: filters.toDate || "",
                productType: filters.productType || "all",
            }).toString();

            const pdfBuffer = await axios.get(
                `/account/soa/${id}/download-excel?${query}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                    responseType: "arraybuffer",
                }
            );

            const blob = new Blob([pdfBuffer.data], {
                type: "application/pdf",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.setAttribute("download", `SOA_List.xlsx`);
            document.body.appendChild(link);
            link.click();

            setIsExcelLoading(false);
        } catch (error) {
            console.error(error);
            setIsExcelLoading(false);
        }
    };

    const downloadSoaPdf = async (filters) => {
        try {
            setIsPdfLoading(true);

            const query = new URLSearchParams({
                skip: filters.skip,
                limit: filters.limit,
                dateFrom: filters.fromDate || "",
                dateTo: filters.toDate || "",
                productType: filters.productType || "all",
            }).toString();

            const pdfBuffer = await axios.get(
                `/account/soa/${id}/download-pdf?${query}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                    responseType: "arraybuffer",
                }
            );

            const blob = new Blob([pdfBuffer.data], {
                type: "application/pdf",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.setAttribute("download", `SOA_List.pdf`);
            document.body.appendChild(link);
            link.click();

            setIsPdfLoading(false);
        } catch (error) {
            console.error(error);
            setIsPdfLoading(false);
        }
    };

    const clearFilters = () => {
        setFilters({
            limit: 10,
            skip: 0,
            fromDate: "",
            toDate: "",
            productType: "",
            totalEntries: 0,
        });
    };

    useEffect(() => {
        fetchSOAList({ ...filters });
    }, [filters.skip]);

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
                    <span>{">"} </span>
                    <span> SOA List</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">SOA List</h1>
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
                            <button
                                className="px-3 bg-[#299cdb] flex items-center justify-center gap-[10px]"
                                disabled={isExcelLoading}
                                onClick={() => downloadSoaExcel({ ...filters })}
                            >
                                <FiDownload />{" "}
                                {isExcelLoading ? (
                                    <BtnLoader />
                                ) : (
                                    " Download Excel"
                                )}
                            </button>
                            <button
                                className="px-3 bg-orange-500 flex items-center gap-2 text-white"
                                onClick={() => downloadSoaPdf({ ...filters })}
                                disabled={isPdfLoading}
                            >
                                <FiDownload />
                                {isPdfLoading ? <BtnLoader /> : " Download Pdf"}
                            </button>
                        </div>{" "}
                    </div>

                    <form
                        className="grid grid-cols-8 items-end gap-4 border-b border-dashed p-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            fetchSOAList({ ...filters });
                        }}
                    >
                        <div className="col-span-2">
                            <label htmlFor="">Product Type</label>
                            <select
                                name="productType"
                                id=""
                                value={filters.productType || ""}
                                onChange={handleChange}
                            >
                                <option value="">All</option>
                                <option value="attraction">Attraction</option>
                                <option value="attraction-transfer">
                                    Attraction Transfer
                                </option>
                                <option value="qtn-attraction">
                                    Quotation Atrraction
                                </option>
                                <option value="qtn-attraction-transfer">
                                    Quotation Attraction Transfer
                                </option>
                                <option value="ext-attraction">
                                    External Attractions
                                </option>
                                <option value="hotel">Hotel</option>
                                <option value="qtn-hotel">
                                    Quotation Hotel
                                </option>
                                <option value="transfer">Transfer</option>
                                <option value="ext-visa">External Visa</option>
                            </select>
                        </div>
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
                                Oops.. No SOA found
                            </span>
                        </div>
                    ) : (
                        <AccountSOAListTable
                            entries={entries}
                            filters={filters}
                            setFilters={setFilters}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

export default AccountSOAListPage;
