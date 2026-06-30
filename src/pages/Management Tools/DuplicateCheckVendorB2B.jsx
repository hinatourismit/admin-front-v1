import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { BiFilter } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

import axios from "../../axios";
import { PageLoader } from "../../components";

export default function DuplicateCheckVendorB2B() {
    const [result, setResult] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState({
        type: "vendor",
        checkBy: "name",
    });

    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });

        if (e.target.name === "type") {
            setResult([]);
        }
    };

    const fetchData = async ({ ...filters }) => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/management-tools/duplicate-check/vendor-b2b?type=${filters.type}&checkBy=${filters.checkBy}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setResult(response.data?.result);

            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Duplicate Check
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Core </span>
                    <span>{">"} </span>
                    <span> Management Tools</span>
                    <span>{">"} </span>
                    <span> Duplicate Check</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Vendor / B2B</h1>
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
                                <option value="vendor">Vendor</option>
                                <option value="reseller">B2B</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="">Check By</label>
                            <select
                                name="checkBy"
                                id=""
                                value={filters.checkBy || ""}
                                onChange={handleChange}
                            >
                                <option value="name">Name</option>
                                <option value="domain">Domain</option>
                                <option value="companyName">
                                    Company Name
                                </option>
                                <option value="code">Provider Code</option>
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
                    ) : result?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm text-grayColor block mt-[6px]">
                                Oops.. No results found
                            </span>
                        </div>
                    ) : (
                        <div className="p-2 sm:p-4 md:p-6 max-w-screen-xl mx-auto space-y-10 bg-white">
                            <DuplicateGroup
                                groups={result}
                                color="gray"
                                type={filters.type}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const DuplicateGroup = ({ title, groups, color, type }) => {
    // const navigate = useNavigate();

    const handleRowClick = (vendorId) => {
        window.open(
            `/${type === "vendor" ? "vendor" : "b2b"}/${vendorId}/details`,
            "_blank"
        );
    };
    return (
        <div className="space-y-4">
            <h2 className={`text-xl font-semibold text-${color}-700`}>
                {title}
            </h2>

            {groups.length > 0 ? (
                groups.map((group, idx) => (
                    <div
                        key={idx}
                        className={`border border-${color}-300 rounded-2xl p-4 shadow-sm bg-${color}-50`}
                    >
                        <p className={`text-${color}-900 font-medium`}>
                            <span className="italic">{group._id}</span> (
                            {group.count})
                        </p>

                        <div className="overflow-x-auto mt-3">
                            <table className="min-w-full text-sm table-auto">
                                <thead className={`text-${color}-800`}>
                                    <tr>
                                        <th className="text-left pr-4">Name</th>
                                        <th className="text-right">Email</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ...((group?.[`${type}s`] &&
                                            group[`${type}s`]) ||
                                            []),
                                    ].map((d) => (
                                        <tr
                                            key={d._id}
                                            onClick={() =>
                                                handleRowClick(d._id)
                                            }
                                            className="border-t border-gray-200 cursor-pointer hover:bg-gray-100 transition"
                                        >
                                            <td className="pr-4 py-2">
                                                {d.name}
                                            </td>
                                            <td className="py-2 text-right">
                                                {d.email}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))
            ) : (
                <p className="text-gray-500 italic">No duplicates found.</p>
            )}
        </div>
    );
};
