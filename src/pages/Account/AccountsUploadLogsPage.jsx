import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import moment from "moment";

import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";

export default function AccountsUploadLogsPage() {
    const [logs, setLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState({
        type: "purchase-payment",
        skip: 0,
        limit: 10,
        totalLogs: 0,
    });

    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const fetchData = async ({ ...filters }) => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/account/upload/logs?skip=${filters.skip}&limit=${filters.limit}&type=${filters.type}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setLogs(response.data?.logs);
            setFilters((prev) => {
                return {
                    ...prev,
                    totalLogs: response.data?.totalLogs,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchData({ ...filters });
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Accounts Upload Logs
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Accounts </span>
                    <span>{">"} </span>
                    <span> Accounts Upload Logs</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Accounts Upload Logs</h1>
                        {/* <div className="flex items-center gap-[10px]">
                            <div>
                                <Link to={`add`}>
                                    <button className="w-[150px]">
                                        + Add New
                                    </button>
                                </Link>
                            </div>
                            <div>
                                <button
                                    className="px-3 bg-orange-500 flex items-center gap-2"
                                    onClick={() =>
                                        getExcelSheet({ ...filters })
                                    }
                                >
                                    <FiDownload />
                                    Download Excel
                                </button>
                            </div>
                        </div> */}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            fetchData({ ...filters });
                            // if (filters.skip !== 0) {
                            //     setFilters({ ...filters, skip: 0 });
                            // } else {
                            //     fetchResellers({ ...filters });
                            // }
                        }}
                        className="grid grid-cols-7 items-end gap-4 border-b border-dashed p-4"
                    >
                        <div>
                            <label htmlFor="">Type</label>
                            <select
                                name="type"
                                id=""
                                value={filters.type || ""}
                                onChange={handleChange}
                            >
                                <option value="purchase-payment">
                                    Purchase Payment
                                </option>
                                <option value="payment-recieved">
                                    Payment Recieved
                                </option>
                            </select>
                        </div>

                        <button
                            className="flex items-center justify-center gap-[10px]"
                            disabled={isLoading}
                        >
                            <BiFilter /> Load
                        </button>
                    </form>

                    {isLoading ? (
                        <PageLoader />
                    ) : logs?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No results found
                            </span>
                        </div>
                    ) : (
                        <div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Reference No
                                            </th>
                                            <th className="font-[500] p-3">
                                                Upload Date Time
                                            </th>
                                            <th className="font-[500] p-3">
                                                Uploader
                                            </th>
                                            <th className="font-[500] p-3">
                                                Total
                                            </th>
                                            <th className="font-[500] p-3">
                                                Success
                                            </th>
                                            <th className="font-[500] p-3">
                                                Failed
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {logs?.map((log) => {
                                            return (
                                                <tr
                                                    key={log?._id}
                                                    className="border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9]"
                                                    onClick={() =>
                                                        navigate(`${log?._id}`)
                                                    }
                                                >
                                                    <td className="p-3">
                                                        {log?.referenceNumber}
                                                    </td>
                                                    <td className="p-3">
                                                        {/* {formatDate(
                                                            log?.uploadDateTime ||
                                                                "N/A"
                                                        )} */}

                                                        {moment
                                                            .utc(
                                                                log?.uploadDateTime
                                                            )
                                                            .local()
                                                            .format(
                                                                "MMMM Do YYYY, h:mm:ss a"
                                                            )}
                                                    </td>
                                                    <td className="p-3">
                                                        {log?.uploader?.name}
                                                    </td>
                                                    <td className="p-3">
                                                        {log?.totalCount ||
                                                            "N/A"}
                                                    </td>
                                                    <td className="p-3">
                                                        {log?.successCount}
                                                    </td>
                                                    <td className="p-3">
                                                        {log?.errorCount}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-4">
                                <Pagination
                                    limit={filters?.limit}
                                    skip={filters?.skip}
                                    total={filters?.totalLogs}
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
