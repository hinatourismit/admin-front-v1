import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";

import {
    BtnLoader,
    PageLoader,
    Pagination,
    SelectDropdown,
} from "../../components";
import axios from "../../axios";
import { FiDownload } from "react-icons/fi";
import { formatDate } from "../../utils";

export default function SingleResellerLedgerTransactionsPage() {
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

            const res = await axios.get(
                `/ledger-transactions/b2b/${id}/all?${query}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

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
                        <option value="qtn-hotel">Quotation Hotel</option>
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
                        Oops.. No Entries found
                    </span>
                </div>
            ) : (
                <ListTable
                    entries={entries}
                    filters={filters}
                    setFilters={setFilters}
                />
            )}
        </div>
    );
}

function ListTable({ entries, filters, setFilters }) {
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Date </th>
                            <th className="font-[500] p-3">Name </th>
                            <th className="font-[500] p-3">Type</th>
                            <th className="font-[500] p-3">Product Type</th>
                            <th className="font-[500] p-3">Description</th>
                            <th className="font-[500] p-3">Dr</th>{" "}
                            <th className="font-[500] p-3">Cr</th>{" "}
                            <th className="font-[500] p-3">Running Balance</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {entries?.map((entry, index) => (
                            <ListRow key={index} ledger={entry} index={index} />
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4">
                <Pagination
                    limit={filters?.limit}
                    skip={filters?.skip}
                    total={filters?.totalEntries}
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
    );
}

function ListRow({ ledger, index }) {
    const navigate = useNavigate();
    return (
        <>
            <tr
                onClick={() => navigate(`/accounts/chart/ledger/${ledger._id}`)}
                key={index}
                className="border-b border-tableBorderColor cursor-pointer"
            >
                <td className="p-3 ">{formatDate(ledger?.date)}</td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.chartOfAccountId?.name}
                </td>{" "}
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.ledgerChartOfAccount?.type}
                </td>
                <td className="p-3 uppercase"> {ledger?.productType}</td>
                <td className="p-3 uppercase"> {ledger?.description}</td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.drCr === "debit"
                        ? ledger?.totalAmount.toFixed(2)
                        : "-"}
                </td>{" "}
                <td className="p-3 uppercase">
                    {ledger?.drCr === "credit"
                        ? ledger?.totalAmount.toFixed(2)
                        : "-"}
                </td>{" "}
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.runningBalance?.toFixed(2)}
                </td>{" "}
            </tr>{" "}
        </>
    );
}
