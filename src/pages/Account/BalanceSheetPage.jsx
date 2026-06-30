import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { PageLoader } from "../../components";

function BalanceSheetPage() {
    const [balanceSheet, setBalanceSheet] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();
    const [totalBalance, setTotalBalance] = useState({
        totalCredit: 0,
        totalDebit: 0,
        totalSum: 0,
    });
    const getBalanceSheetDetails = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get("/account/final/balance-sheet", {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setBalanceSheet(res.data);

            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getBalanceSheetDetails();
    }, []);

    const grandTotal = () => {
        let totalSum = 0;
        let totalDebit = 0;
        let totalCredit = 0;

        balanceSheet.forEach((balance) => {
            totalDebit += balance.elemDebit;
            totalCredit += balance.elemCredit;
            totalSum += balance.elemTotal;
        });

        setTotalBalance({
            totalSum,
            totalDebit,
            totalCredit,
        });
    };

    useEffect(() => {
        grandTotal();
    }, [balanceSheet]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Balance Sheet
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <span> Balance Sheet</span>
                </div>
            </div>
            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="flex flex-col  justify-center items-center py-5 px-10 gap-10">
                    {balanceSheet?.map((bs, ind) => (
                        <div
                            key={ind}
                            className="w-full bg-blue-50 rounded-lg border   shadow-md"
                        >
                            <div className="flex justify-center items-center m-5">
                                <h1 className="text-md font-medium text-gray-800">
                                    {bs?.name}
                                </h1>
                            </div>{" "}
                            {bs?.groupResults?.map((ele, ind) => (
                                <div
                                    key={ind}
                                    className="w-full bg-[#002366] rounded-lg shadow-md pt-2 mt-5"
                                >
                                    <div className="flex ml-5 items-center mb-5">
                                        <h1 className="text-sm font-medium text-white">
                                            {ele?.groupName}
                                        </h1>
                                    </div>

                                    <div className="w-full bg-white rounded-lg shadow-md overflow-hidden ">
                                        <table className="w-full ">
                                            <thead className="bg-[#f3f6f9] text-gray-600 text-sm uppercase">
                                                <tr>
                                                    <th className="font-semibold p-3 text-left w-96">
                                                        Type
                                                    </th>
                                                    {ele?.type === "credit" ? (
                                                        <>
                                                            <th className="font-semibold p-3 text-left w-60">
                                                                {/* Cr */}
                                                            </th>{" "}
                                                            <th className="font-semibold p-3 text-left w-60">
                                                                {/* Dr */}
                                                            </th>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <th className="font-semibold p-3 text-left w-60">
                                                                {/* Dr */}
                                                            </th>{" "}
                                                            <th className="font-semibold p-3 text-left w-60">
                                                                {/* Cr */}
                                                            </th>{" "}
                                                        </>
                                                    )}

                                                    <th className="font-semibold p-3 text-right">
                                                        Balance
                                                    </th>
                                                </tr>
                                            </thead>
                                        </table>
                                        <div
                                        // className="max-h-64 overflow-y-auto"
                                        >
                                            <table className="w-full">
                                                <tbody className="text-sm">
                                                    {ele?.results?.map(
                                                        (item, idx) => (
                                                            <tr
                                                                onClick={() =>
                                                                    [
                                                                        "account-receivable",
                                                                        "account-payable",
                                                                    ].includes(
                                                                        item?.natureName
                                                                            ?.toLowerCase()
                                                                            .replace(
                                                                                /\s+/g,
                                                                                "-"
                                                                            )
                                                                    ) &&
                                                                    navigate(
                                                                        `/balance-sheet/${ele?.groupName
                                                                            ?.toLowerCase()
                                                                            .replace(
                                                                                /\s+/g,
                                                                                "-"
                                                                            )}/${item?.natureName
                                                                            ?.toLowerCase()
                                                                            .replace(
                                                                                /\s+/g,
                                                                                "-"
                                                                            )}`
                                                                    )
                                                                }
                                                                key={idx}
                                                                className={`border-b border-gray-200 hover:bg-gray-100 ${
                                                                    [
                                                                        "account-receivable",
                                                                        "account-payable",
                                                                    ].includes(
                                                                        item?.natureName
                                                                            ?.toLowerCase()
                                                                            .replace(
                                                                                /\s+/g,
                                                                                "-"
                                                                            )
                                                                    )
                                                                        ? "cursor-pointer"
                                                                        : ""
                                                                }`}
                                                            >
                                                                <td className="p-3 uppercase w-96 text-left">
                                                                    {
                                                                        item?.natureName
                                                                    }
                                                                </td>{" "}
                                                                {ele?.type ===
                                                                "credit" ? (
                                                                    <>
                                                                        {" "}
                                                                        <td className="p-3 uppercase w-60 text-left">
                                                                            {/* {item?.totalCreditAmount?.toFixed(
                                                                                2
                                                                            ) ||
                                                                                0} */}
                                                                        </td>
                                                                        <td className="p-3 uppercase w-60 text-left">
                                                                            {/* {item?.totalDebitAmount?.toFixed(
                                                                                2
                                                                            ) ||
                                                                                0} */}
                                                                        </td>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <td className="p-3 uppercase w-60 text-left">
                                                                            {/* {item?.totalDebitAmount?.toFixed(
                                                                                2
                                                                            ) ||
                                                                                0} */}
                                                                        </td>
                                                                        <td className="p-3 uppercase w-60 text-left">
                                                                            {/* {item?.totalCreditAmount?.toFixed(
                                                                                2
                                                                            ) ||
                                                                                0} */}
                                                                        </td>
                                                                    </>
                                                                )}
                                                                <td className="p-3 uppercase text-right">
                                                                    {item?.totalAmount?.toFixed(
                                                                        2
                                                                    ) || 0}
                                                                </td>
                                                            </tr>
                                                        )
                                                    )}{" "}
                                                    <tr className="border-b border-gray-200 hover:bg-gray-100">
                                                        <td className="p-3 uppercase w-96 text-left font-medium text-sm">
                                                            Total
                                                        </td>
                                                        {ele?.type ===
                                                        "credit" ? (
                                                            <>
                                                                {" "}
                                                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                                    {/* {ele?.totalCreditSum?.toFixed(
                                                                        2
                                                                    ) || 0} */}
                                                                </td>
                                                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                                    {/* {ele?.totalDebitSum?.toFixed(
                                                                        2
                                                                    ) || 0} */}
                                                                </td>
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
                                                        <td className="p-3 uppercase text-right font-medium text-sm">
                                                            {ele?.totalSum?.toFixed(
                                                                2
                                                            ) || 0}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="mt-5 bg-[#002366] text-white rounded-lg shadow-md">
                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                    total
                                </td>
                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                    {/* {bs?.elemDebit?.toFixed(2) || 0} */}
                                </td>
                                <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                    {/* {bs?.elemCredit?.toFixed(2) || 0} */}
                                </td>{" "}
                                <td className="p-3 uppercase text-right font-medium text-sm">
                                    {bs?.elemTotal?.toFixed(2) || 0}
                                </td>
                            </div>
                        </div>
                    ))}

                    <div
                        // key={ind}
                        className="w-full bg-white rounded-lg shadow-md pt-2"
                    >
                        {/* <div className="flex justify-center items-center mb-5">
                            <h1 className="text-sm font-medium text-gray-800">
                                Final Balance
                            </h1>
                        </div> */}

                        <div className="w-full bg-white rounded-lg shadow-md overflow-hidden">
                            {/* <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-gray-600 text-sm uppercase">
                                    <tr>
                                        <th className="font-semibold p-3 text-left w-96">
                                            Type
                                        </th>
                                        <th className="font-semibold p-3 text-left w-60">
                                            Cr
                                        </th>{" "}
                                        <th className="font-semibold p-3 text-left w-60">
                                            Dr
                                        </th>
                                        <th className="font-semibold p-3 text-left">
                                            Balance
                                        </th>
                                    </tr>
                                </thead>
                            </table> */}
                            <div
                            // className="max-h-64 overflow-y-auto"
                            >
                                <table className="w-full">
                                    <tbody className="text-sm">
                                        <tr className="border-b border-gray-200 hover:bg-gray-100">
                                            <td className="p-3 uppercase w-96 text-left font-medium text-sm">
                                                Balance
                                            </td>

                                            <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                {/* {totalBalance?.totalCredit?.toFixed(
                                                    2
                                                ) || 0} */}
                                            </td>
                                            <td className="p-3 uppercase w-60 text-left font-medium text-sm">
                                                {/* {totalBalance?.totalDebit?.toFixed(
                                                    2
                                                ) || 0} */}
                                            </td>

                                            <td className="p-3 uppercase text-right font-medium text-sm">
                                                {totalBalance?.totalSum?.toFixed(
                                                    2
                                                ) || 0}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BalanceSheetPage;
