import React, { useState } from "react";
import SingleAccountDetailsTableRow from "./SingleAccountDetailsTableRow";

export default function SingleAccountsDetailsTable({
    order,
    setOrder,
    productType,
    page,
}) {
    return (
        <div>
            <table className="w-full">
                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                    <tr>
                        <th className="font-[500] p-3">Transfer Type</th>
                        <th className="font-[500] p-3">Booking Type</th>
                        <th className="font-[500] p-3">Date</th>
                        <th className="font-[500] p-3">Quantity</th>
                        <th className="font-[500] p-3">Net Amount</th>
                        <th className="font-[500] p-3">Vat Amount</th>{" "}
                        <th className="font-[500] p-3">Govt Charge</th>
                        <th className="font-[500] p-3">Total Amount</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {order?.map((orderItem, orderItemIndex) => {
                        return (
                            <SingleAccountDetailsTableRow
                                key={orderItemIndex}
                                transaction={orderItem}
                                productType={productType}
                                page={page}
                            />
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
