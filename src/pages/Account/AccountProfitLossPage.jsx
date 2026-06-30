import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { PageLoader } from "../../components";
import { BiFilter } from "react-icons/bi";

function AccountProfitLossPage() {
    const [balanceSheet, setBalanceSheet] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();

    const [quickSelect, setQuickSelect] = useState("");
    const [filters, setFilters] = useState({
        fromDate: "",
        toDate: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFilters({
            ...filters,
            [name]: value,
        });
    };

    const getBalanceSheetDetails = async (customFilters = filters) => {
        try {
            setIsLoading(true);
            const query = new URLSearchParams({
                dateFrom: customFilters.fromDate || "",
                dateTo: customFilters.toDate || "",
            }).toString();

            const res = await axios.get(`/account/profit-loss/all?${query}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setBalanceSheet(res.data);

            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    const clearFilters = () => {
        const resetFilters = {
            fromDate: "",
            toDate: "",
        };
        setQuickSelect("");
        setFilters(resetFilters);
        getBalanceSheetDetails(resetFilters);
    };

    useEffect(() => {
        getBalanceSheetDetails();
    }, []);

    const grandTotal = (one, two) => {
        const total = (one || 0) + (two || 0); // Handle undefined values
        return total.toFixed(2); // Return as a string with two decimal places
    };

    return (
        <div>
            <div className="py-5 px-10">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Profit Loss Sheet</h1>
                    </div>
                    <form
                        className="flex items-end gap-4 border-b border-dashed p-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            getBalanceSheetDetails({ ...filters });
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
                            <label htmlFor="">Select Month</label>
                            <select
                                name="quickSelect"
                                value={quickSelect}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setQuickSelect(val);
                                    if (!val) return;
                                    const now = new Date();
                                    const toDate = now
                                        .toISOString()
                                        .split("T")[0];
                                    const fromDateObj = new Date();
                                    fromDateObj.setMonth(
                                        fromDateObj.getMonth() - Number(val),
                                    );
                                    const fromDate = fromDateObj
                                        .toISOString()
                                        .split("T")[0];
                                    setFilters((prev) => ({
                                        ...prev,
                                        fromDate,
                                        toDate,
                                    }));
                                }}
                            >
                                <option value="">Select Range</option>
                                <option value="1">Last 1 Month</option>
                                <option value="2">Last 2 Months</option>
                                <option value="3">Last 3 Months</option>
                                <option value="6">Last 6 Months</option>
                            </select>
                        </div>
                        <button className="flex items-center justify-center gap-[10px] w-[120px]">
                            <BiFilter /> Filter
                        </button>
                        <button
                            className="bg-slate-200 text-textColor w-[100px]"
                            onClick={clearFilters}
                            type="button"
                        >
                            Clear
                        </button>
                    </form>
                </div>
            </div>
            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="flex flex-col justify-center items-center py-5 px-10 gap-10">
                    {balanceSheet?.map((ele, ind) => (
                        <div
                            key={ind}
                            className="w-full bg-white rounded-lg shadow-md pt-2"
                        >
                            <div className="flex justify-center items-center mb-5">
                                <h1 className="text-sm font-medium text-gray-800">
                                    {ele?.groupName}
                                </h1>
                            </div>

                            <div className="w-full bg-white rounded-lg shadow-md overflow-hidden">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-gray-600 text-sm uppercase">
                                        <tr>
                                            <th className="font-semibold p-3 text-left w-96">
                                                Type
                                            </th>
                                            {ele?.groupName === "GrossProfit" ||
                                            ele?.groupName === "NetProfit" ? (
                                                <>
                                                    <th className="font-semibold p-3 text-left w-60">
                                                        Direct Revenue
                                                    </th>
                                                    <th className="font-semibold p-3 text-left w-60">
                                                        Direct Expense
                                                    </th>
                                                    {ele?.groupName ===
                                                        "NetProfit" && (
                                                        <>
                                                            <th className="font-semibold p-3 text-left w-60">
                                                                In-Direct
                                                                Revenue
                                                            </th>
                                                            <th className="font-semibold p-3 text-left w-60">
                                                                In-Direct
                                                                Expense
                                                            </th>
                                                        </>
                                                    )}
                                                </>
                                            ) : (
                                                <>
                                                    <th className="font-semibold p-3 text-left w-60">
                                                        {/* Dr */}
                                                    </th>
                                                    <th className="font-semibold p-3 text-left w-60">
                                                        {/* Cr */}
                                                    </th>
                                                </>
                                            )}

                                            <th className="font-semibold p-3 text-left">
                                                Total
                                            </th>
                                        </tr>
                                    </thead>
                                </table>
                                <div
                                // className="max-h-64 overflow-y-auto"
                                >
                                    <table className="w-full">
                                        <tbody className="text-sm">
                                            {ele?.results?.map((item, idx) => (
                                                <tr
                                                    key={idx}
                                                    className="border-b border-gray-200 hover:bg-gray-100"
                                                    onClick={() =>
                                                        navigate(
                                                            `group/${ele.groupId}/head/${item.headId}`,
                                                        )
                                                    }
                                                >
                                                    <td className="p-3 uppercase w-96 text-left">
                                                        {item?.headName}
                                                    </td>
                                                    <td className="p-3 uppercase w-60 text-left">
                                                        {/* {item?.totalDebitAmount?.toFixed(
                                                            2
                                                        ) || 0} */}
                                                    </td>
                                                    <td className="p-3 uppercase w-60 text-left">
                                                        {/* {item?.totalCreditAmount?.toFixed(
                                                            2
                                                        ) || 0} */}
                                                    </td>
                                                    <td className="p-3 uppercase text-left">
                                                        {item?.totalAmount?.toFixed(
                                                            2,
                                                        ) || 0}
                                                    </td>
                                                </tr>
                                            ))}{" "}
                                            <tr className="border-b border-gray-200 hover:bg-gray-100">
                                                <td className="p-3 uppercase w-96 text-left font-medium text-sm">
                                                    Total
                                                </td>
                                                {ele?.groupName ===
                                                    "GrossProfit" ||
                                                ele?.groupName ===
                                                    "NetProfit" ? (
                                                    <>
                                                        <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                            {ele?.directRevenueSum?.toFixed(
                                                                2,
                                                            ) || 0}
                                                        </td>
                                                        <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                            {ele?.directExpenseSum?.toFixed(
                                                                2,
                                                            ) || 0}
                                                        </td>
                                                        {ele?.groupName ===
                                                            "NetProfit" && (
                                                            <>
                                                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                                    {ele?.IndirectIncomeSum?.toFixed(
                                                                        2,
                                                                    ) || 0}
                                                                </td>
                                                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                                    {ele?.IndirectExpenseSum?.toFixed(
                                                                        2,
                                                                    ) || 0}
                                                                </td>
                                                            </>
                                                        )}
                                                    </>
                                                ) : (
                                                    <>
                                                        <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                            {/* {ele?.totalDebitSum?.toFixed(
                                                                2
                                                            ) || 0} */}
                                                        </td>
                                                        <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                            {/* {ele?.totalCreditSum?.toFixed(
                                                                2
                                                            ) || 0} */}
                                                        </td>
                                                    </>
                                                )}
                                                <td className="p-3 uppercase text-left font-medium text-sm">
                                                    {ele?.totalSum?.toFixed(
                                                        2,
                                                    ) || 0}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AccountProfitLossPage;
