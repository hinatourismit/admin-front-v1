import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";
import axios from "../../../axios";
import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader, PageLoader } from "../../../components";
import SingleAccountDetailsTableRow from "./SingleAccountDetailsTableRow";
import SingleAttractionSupportingTableRow from "./SingleAttractionSupportingTableRow";

export default function AttractionSingleAccountDetailsModal({
    transactionId,
    setIsModal,
    page,
}) {
    const [data, setData] = useState({});
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [items, setItems] = useState([]);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => setIsModal(false));
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchinventoryPurchase = async () => {
        try {
            setIsLoading(true);
            let response;
            if (page === "purchase") {
                response = await axios.get(
                    `/account/inventory/single/supporting/${transactionId}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else if (page === "purchase-cancellation") {
                response = await axios.get(
                    `/account/purchase-cancellation/single/supporting/${transactionId}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else if (page === "sales-cancellation") {
                response = await axios.get(
                    `/account/sales-cancellation/single/supporting/${transactionId}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
            }

            const {
                activityId,
                transferType,
                bookingType,
                bookingDetails,
                ticketDetails,
                transferDetails,
            } = response.data;
            setData({ activityId, transferType, bookingType });
            setItems([...bookingDetails, ...ticketDetails, ...transferDetails]);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchinventoryPurchase();
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[1000px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Detail Supporting Data</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            console.log("Closing modal"); // Debugging line
                            setIsModal(false);
                        }}
                    >
                        <MdClose />
                    </button>
                </div>
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="p-4">
                        <div>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        {data.transferType === "without" &&
                                            data.bookingType === "booking" && (
                                                <th className="font-[500] p-3">
                                                    Pax Type
                                                </th>
                                            )}
                                        {data.transferType === "without" &&
                                            data.bookingType === "ticket" && (
                                                <th className="font-[500] p-3">
                                                    Ticket No
                                                </th>
                                            )}
                                        {data.transferType === "private" && (
                                            <th className="font-[500] p-3">
                                                vehicleName
                                            </th>
                                        )}
                                        {data.transferType === "shared" && (
                                            <th className="font-[500] p-3">
                                                vehicleName
                                            </th>
                                        )}
                                        <th className="font-[500] p-3">
                                            Quantity
                                        </th>
                                        <th className="font-[500] p-3">
                                            Net Amount
                                        </th>
                                        <th className="font-[500] p-3">
                                            Vat Amount
                                        </th>{" "}
                                        <th className="font-[500] p-3">
                                            Govt Charge
                                        </th>
                                        <th className="font-[500] p-3">
                                            Total Amount
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {" "}
                                    {items?.map((orderItem, orderItemIndex) => {
                                        return (
                                            <SingleAttractionSupportingTableRow
                                                key={orderItemIndex}
                                                index={orderItemIndex}
                                                transaction={orderItem}
                                                bookingType={data.bookingType}
                                                transferType={data.transferType}
                                            />
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
