import { useEffect, useState } from "react";
import { PageLoader, Pagination } from "../../components";
import { Link, useSearchParams } from "react-router-dom";
import axios from "../../axios";
import { useSelector } from "react-redux";
import AgingReportRow from "./AgingReportRow";

function VendorAgingReport() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState([]);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        total: 0,
        text: "",
    });
    const [searchParams, setSearchParams] = useSearchParams();

    const { jwtToken } = useSelector((state) => state.admin);

    const prevSearchParams = (e) => {
        let params = {};
        for (let [key, value] of searchParams.entries()) {
            params[key] = value;
        }
        return params;
    };

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e?.target.name]: e?.target.value };
        });
    };
    const fetchEntries = async ({ skip, limit, text }) => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/account/final/balance-sheet/current-liabilities/account-payable?skip=${skip}&limit=${limit}&search=${text}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setResult(response.data?.data);
            setFilters((prev) => {
                return {
                    ...prev,
                    total: response.data?.data?.totalChartAccounts,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchEntries({ ...filters });
    }, [filters.skip]);

    // useEffect(() => {
    //     let skip =
    //         Number(searchParams.get("skip")) > 0
    //             ? Number(searchParams.get("skip")) - 1
    //             : 0;
    //     let limit =
    //         Number(searchParams.get("limit")) > 0
    //             ? Number(searchParams.get("limit"))
    //             : 10;
    //     let text = searchParams.get("text") || "";

    //     setFilters((prev) => {
    //         return { ...prev, skip, limit, text };
    //     });
    //     fetchEntries({ skip, limit, text });
    // }, [searchParams]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Vendor Aging Report
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Balance Sheet</span>
                    <span>{">"} </span>
                    <span>Vendor Aging Report</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Account Payable</h1>
                        <div className="flex items-center gap-[15px]">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (filters.skip !== 0) {
                                        setFilters({ ...filters, skip: 0 });
                                    } else {
                                        fetchEntries({ ...filters });
                                    }
                                }}
                                className="flex items-center gap-[10px]"
                            >
                                <input
                                    type="text"
                                    name="text"
                                    value={filters.text || ""}
                                    onChange={handleChange}
                                    placeholder="Search here..."
                                />

                                <button className="px-5"> Search</button>
                            </form>
                        </div>
                    </div>
                    {isLoading ? (
                        <div>
                            <PageLoader />
                        </div>
                    ) : result?.entries?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No entries found
                            </span>
                        </div>
                    ) : (
                        <div>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        {/* <th className="capitalize font-[500] p-3">
                                            Ref No
                                        </th> */}
                                        <th className="capitalize font-[500] p-3">
                                            Vendor
                                        </th>
                                        {/* {result?.drCr === "credit" ? (
                                            <>
                                                <th className="capitalize font-[500] p-3">
                                                    Cr
                                                </th>{" "}
                                                <th className="capitalize font-[500] p-3">
                                                    Dr
                                                </th>
                                            </>
                                        ) : (
                                            <>
                                                <th className="capitalize font-[500] p-3">
                                                    Dr
                                                </th>{" "}
                                                <th className="capitalize font-[500] p-3">
                                                    Cr
                                                </th>{" "}
                                            </>
                                        )} */}
                                        <>
                                            <th className="capitalize font-[500] p-3">
                                                {/* Dr */}
                                            </th>{" "}
                                            <th className="capitalize font-[500] p-3">
                                                {/* Cr */}
                                            </th>{" "}
                                            <th className="capitalize font-[500] p-3">
                                                Balance
                                            </th>
                                        </>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {result?.entries?.map((entry) => {
                                        return (
                                            <AgingReportRow
                                                entry={entry}
                                                key={entry?.chartAccountId}
                                            />
                                        );
                                    })}
                                </tbody>
                            </table>

                            <div className="p-4">
                                <Pagination
                                    limit={filters?.limit}
                                    skip={filters?.skip}
                                    total={filters?.total}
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

export default VendorAgingReport;
