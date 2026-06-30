import { useEffect, useState } from "react";
import { PageLoader, Pagination } from "../../components";
import { Link, useParams, useSearchParams } from "react-router-dom";
import axios from "../../axios";
import { useSelector } from "react-redux";
import ProfitLossHeadRow from "../../features/Accounts/componenets/ProfitLossHeadRow";
import { BiFilter } from "react-icons/bi";

function AccountProfitLossHeadPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState([]);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 100,
        total: 0,
        fromDate: "",
        toDate: "",
    });

    const { headId, groupId } = useParams();

    console.log(result, "RESULT");

    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e?.target.name]: e?.target.value };
        });
    };
    const fetchEntries = async ({ skip, limit, fromDate, toDate }) => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/account/profit-loss/head/${headId}?groupId=${groupId}&skip=${skip}&limit=${limit}&fromDate=${fromDate}&toDate=${toDate}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );
            setResult(response.data);
            setFilters((prev) => {
                return {
                    ...prev,
                    total: response.data?.totalCount,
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

    const clearFilters = () => {
        const resetFilters = {
            fromDate: "",
            toDate: "",
            skip: 0,
            limit: 100,
            total: 0,
        };

        setFilters(resetFilters);
        fetchEntries(resetFilters);
    };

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
                    Profit Loss Sheet
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Balance Sheet</span>
                    <span>{">"} </span>
                    <span>Agent Aging Report</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium capitalize">
                            {result?.headName?.toLowerCase()} Profit Loss Sheet
                        </h1>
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
                                className="grid grid-cols-4 items-end gap-4 border-b border-dashed p-4"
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
                        </div>
                    </div>
                    {isLoading ? (
                        <div>
                            <PageLoader />
                        </div>
                    ) : result?.results?.length < 1 ? (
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
                                            Sl.No
                                        </th>
                                        <th className="capitalize font-[500] p-3">
                                            Name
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
                                        ) : ( */}
                                        <>
                                            <th className="capitalize font-[500] p-3">
                                                {/* Dr */}
                                            </th>{" "}
                                            <th className="capitalize font-[500] p-3">
                                                {/* Cr */}
                                            </th>{" "}
                                        </>
                                        {/* )} */}

                                        <th className="capitalize font-[500] p-3">
                                            Balance
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {result?.results?.map((entry, index) => {
                                        return (
                                            <ProfitLossHeadRow
                                                index={index}
                                                skip={filters.skip}
                                                entry={entry}
                                                key={result?._id}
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

export default AccountProfitLossHeadPage;
