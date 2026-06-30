import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";

import {
    BtnLoader,
    Loader,
    PageLoader,
    Pagination,
    SelectDropdown,
} from "../../components";
import axios from "../../axios";
import { FiDownload } from "react-icons/fi";

function AccountVendorSRListPage() {
    const [entries, setEntries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [vendors, setVendors] = useState([]);
    const [categories, setCategories] = useState([]);

    const [selectedVendor, setSelectedVendor] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const [isPdfLoading, setIsPdfLoading] = useState(false);
    const [isExcelLoading, setIsExcelLoading] = useState(false);

    const [totalStock, setTotalStock] = useState(0);
    const [isTotalLoading, setIsTotalLoading] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);

    const [filters, setFilters] = useState({
        limit: 10,
        skip: 0,
        vendor: "",
        category: "all",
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
                const [vendorsRes, categoriesRes] = await Promise.all([
                    axios.get("/vendor/all/list?limit=0", {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }),
                    axios.get("/account/chart/categories/all?skip=0&limit=0", {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }),
                ]);
                setVendors(vendorsRes?.data?.vendors || []);
                setCategories(categoriesRes?.data?.accountCategories || []);
            } catch (err) {
                setVendors([]);
                setCategories([]);
            }
        };
        fetchLookups();
    }, [jwtToken]);

    const fetchChartAccounts = async () => {
        try {
            setIsLoading(true);

            const query = new URLSearchParams({
                skip: filters.skip,
                limit: filters.limit,
                vendor: filters.vendor || "",
                category: filters.category || "all",
            }).toString();

            const res = await axios.get(
                `/account/reports/vendor/stock/all?${query}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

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

    const fetchTotalOutstanding = async () => {
        try {
            setIsTotalLoading(true);
            const res = await axios.get(
                `/account/reports/vendor/stock/total`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            setTotalStock(res.data.totalStock || 0);
            setIsTotalLoading(false);
        } catch (error) {
            console.error(error);
            setIsTotalLoading(false);
        }
    };

    const clearFilters = () => {
        setSelectedVendor("");
        setSelectedCategory("");
        setFilters({
            limit: 10,
            skip: 0,
            vendor: "",
            category: "all",
            totalEntries: 0,
        });
    };

    const downloadVendorSRExcel = async (filters) => {
        try {
            setIsExcelLoading(true);

            const query = new URLSearchParams({
                vendor: filters.vendor || "",
                category: filters.category || "all",
            }).toString();

            const pdfBuffer = await axios.get(
                `/account/reports/vendor/stock/download-excel?${query}`,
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
            link.setAttribute("download", `vendor-stock-report.xlsx`);
            document.body.appendChild(link);
            link.click();

            setIsExcelLoading(false);
        } catch (error) {
            console.error(error);
            setIsExcelLoading(false);
        }
    };

    const downloadVendorSRPdf = async (filters) => {
        try {
            setIsPdfLoading(true);

            const query = new URLSearchParams({
                vendor: filters.vendor || "",
                category: filters.category || "all",
            }).toString();

            const pdfBuffer = await axios.get(
                `/account/reports/vendor/stock/download-pdf?${query}`,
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
            link.setAttribute("download", `vendor-stock-report.pdf`);
            document.body.appendChild(link);
            link.click();

            setIsPdfLoading(false);
        } catch (error) {
            console.error(error);
            setIsPdfLoading(false);
        }
    };

    useEffect(() => {
        fetchChartAccounts({ ...filters });
        fetchTotalOutstanding()
    }, [filters.skip]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">Vendor SR</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <span> Vendor SR</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Vendor Stock Report</h1>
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
                                onClick={() =>
                                    downloadVendorSRExcel({ ...filters })
                                }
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
                                onClick={() =>
                                    downloadVendorSRPdf({ ...filters })
                                }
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
                            fetchChartAccounts({ ...filters });
                        }}
                    >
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
                        <div className="col-span-2">
                            <label htmlFor="">Categories</label>
                            <div className="w-full">
                                <SelectDropdown
                                    data={[
                                        { _id: "all", categoryName: "All" },
                                        ...categories,
                                    ]}
                                    valueName="_id"
                                    displayName="categoryName"
                                    placeholder="Search..."
                                    selectedData={selectedCategory}
                                    setSelectedData={(val) => {
                                        setSelectedCategory(val);
                                        setFilters((prev) => ({
                                            ...prev,
                                            category:
                                                val === "all" ? "all" : val,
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
                    <div className="w-full bg-blue-50 border-y border-blue-200 px-2 py-2 flex justify-end items-center gap-4">
                        <span className="text-base font-medium text-gray-700">
                            Total Stock Amount :
                        </span>
                        {isTotalLoading ? (
                            <span className="text-lg font-semibold">
                                <Loader />
                            </span>
                        ) : (
                            <span className="text-2xl font-bold">
                                {Number(totalStock|| 0).toFixed(2)} AED
                            </span>
                        )}
                    </div>
                    {isLoading ? (
                        <PageLoader />
                    ) : entries?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No Vendor Stock Report found.
                            </span>
                        </div>
                    ) : (
                        <div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Vendor Name{" "}
                                            </th>
                                            <th className="font-[500] p-3">
                                                Vendor Code
                                            </th>
                                            <th className="font-[500] p-3">
                                                Categories
                                            </th>
                                            <th className="font-[500] p-3">
                                                Stock Amount
                                            </th>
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
                                                        {entry?.vendorName}
                                                    </td>{" "}
                                                    <td className="p-3 uppercase">
                                                        {" "}
                                                        {entry?.vendorCode}
                                                    </td>{" "}
                                                    <td className="p-3 uppercase">
                                                        {entry?.categories
                                                            ?.length
                                                            ? entry.categories.join(
                                                                  ", "
                                                              )
                                                            : "N/A"}
                                                    </td>
                                                    <td className="p-3">
                                                        {" "}
                                                        {entry?.runningBalance?.toFixed(
                                                            2
                                                        )}
                                                    </td>{" "}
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

export default AccountVendorSRListPage;
