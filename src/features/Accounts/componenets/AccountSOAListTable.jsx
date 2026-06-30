import { Pagination } from "../../../components";
import AccountSOAListRow from "./AccountSOAListRow";

function AccountSOAListTable({ entries, filters, setFilters }) {
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                        <tr>
                            <th className="font-[500] p-3">Date </th>
                            <th className="font-[500] p-3">Name </th>
                            <th className="font-[500] p-3">Product Type</th>
                            <th className="font-[500] p-3">Description</th>
                            <th className="font-[500] p-3">Dr</th>{" "}
                            <th className="font-[500] p-3">Cr</th>{" "}
                            <th className="font-[500] p-3">Running Balance</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {entries?.map((entry, index) => (
                            <AccountSOAListRow
                                key={index}
                                ledger={entry}
                                index={index}
                            />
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

export default AccountSOAListTable;
