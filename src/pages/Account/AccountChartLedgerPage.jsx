import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";
import { BsBank2 } from "react-icons/bs";
import { formatDate } from "../../utils";
import JournalEntriesModal from "../../features/Accounts/componenets/JournalEntriesModal";
import JounrnalEntryRow from "../../features/Accounts/componenets/jounrnalEntryRow";

function AccountChartLedgerPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [ledgers, setLedgers] = useState([]);
    const [filters, setFilters] = useState({
        limit: 10,
        skip: 0,
        totalLedgerCount: 0,
    });
    const [chartOfAccount, setChartOfAccount] = useState({});
    const { jwtToken } = useSelector((state) => state.admin);

    const { id } = useParams();

    const fetchLedgerStatements = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get(
                `/account/chart/all-statement/${id}?skip=${filters.skip}&limit=${filters.limit}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setIsLoading(false);
            setLedgers(res?.data?.ledgerStatements);
            setChartOfAccount(res?.data?.findChartOfAccount);
            setFilters({
                ...filters,
                totalLedgerCount: res?.data?.totalStatement,
            });
        } catch (error) {
            setIsLoading(false);
            console.log(error);
        }
    };

    useEffect(() => {
        fetchLedgerStatements();
    }, [filters.skip]);

    return (
        <div>
            <div>
                <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                    <h1 className="font-[600] text-[15px] uppercase">
                        {chartOfAccount ? chartOfAccount?.name : ""} Ledger
                        Statements{" "}
                    </h1>
                    <div className="text-sm text-grayColor">
                        <Link to="/" className="text-textColor">
                            Dashboard{" "}
                        </Link>
                        <span>{">"} </span>
                        <span>Ledger Statements</span>
                    </div>
                </div>

                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">
                                {" "}
                                {chartOfAccount
                                    ? chartOfAccount?.name
                                    : ""}{" "}
                                Ledger statements{" "}
                            </h1>
                        </div>
                        {isLoading ? (
                            <PageLoader />
                        ) : ledgers?.length < 1 ? (
                            <div className="p-6 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Account Found
                                </span>
                            </div>
                        ) : (
                            <div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Date
                                            </th>
                                            <th className="font-[500] p-3">
                                                Name
                                            </th>{" "}
                                            <th className="font-[500] p-3">
                                                Narration
                                            </th>
                                            <th className="font-[500] p-3">
                                                NetAmount
                                            </th>
                                            <th className="font-[500] p-3">
                                                VatAmount
                                            </th>
                                            <th className="font-[500] p-3">
                                                Govt Charge Amount
                                            </th>
                                            <th className="font-[500] p-3">
                                                Dr
                                            </th>{" "}
                                            <th className="font-[500] p-3">
                                                Cr
                                            </th>{" "}
                                            <th className="font-[500] p-3">
                                                Running Balance
                                            </th>{" "}
                                            <th className="font-[500] p-3">
                                                Journal
                                            </th>{" "}
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {ledgers?.map((ledger, index) => {
                                            return (
                                                <JounrnalEntryRow
                                                    key={index}
                                                    ledger={ledger}
                                                    index={index}
                                                />
                                            );
                                        })}
                                    </tbody>
                                </table>

                                <div className="p-4">
                                    <Pagination
                                        limit={filters?.limit}
                                        skip={filters?.skip}
                                        total={filters?.totalLedgerCount}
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
        </div>
    );
}

export default AccountChartLedgerPage;
