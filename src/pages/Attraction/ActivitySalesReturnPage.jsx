import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import { BtnLoader, PageLoader, RichTextEditor } from "../../components";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import SingleAttractionCnacellationTicketTable from "../../features/Attractions/components/SingleAttractionCnacellationTicketTable";
import { formatDate } from "../../utils";
import useDynamicAmountUpdater from "../../hooks/useDynamicAmountUpdater";
import useDynamicDetailsUpdater from "../../hooks/useDynamicAmountUpdater";
import useDynamicArrayDelete from "../../hooks/useDynamicArrayDelete";

function ActivitySalesReturnPage() {
    const [data, setData] = useState({});
    const [paxDetails, setPaxDetails] = useState([]);
    const [initialPaxDetails, setInititalPaxDetails] = useState([]);
    const [transferDetails, setTransferDetails] = useState([]);
    const [initialTransferDetails, setInitialTransferDetails] = useState([]);

    const [ticketDetails, setTicketDetails] = useState([]);
    const [selectedTickets, setSelectedTickets] = useState([]);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { orderId, activityId } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const updatePaxField = useDynamicDetailsUpdater(
        paxDetails,
        setPaxDetails,
        initialPaxDetails
    );
    const updateTransferField = useDynamicDetailsUpdater(
        transferDetails,
        setTransferDetails,
        initialTransferDetails
    );

    const handleDataChange = (
        e,
        type = "pax",
        index,
        innerIndex = undefined
    ) => {
        try {
            setError("");
            if (type === "pax") {
                updatePaxField(e, index, innerIndex);
            } else {
                updateTransferField(e, index, innerIndex);
            }
        } catch (error) {
            const errorMessage =
                error instanceof Error
                    ? error.message // Get the error message as a string
                    : typeof error === "string" // If the error is already a string
                    ? error
                    : "Quantity must not exceed the initial quantity"; // Default message

            setError(errorMessage);
        }
    };

    const deletePaxItem = useDynamicArrayDelete(paxDetails, setPaxDetails);
    const deleteTransferItem = useDynamicArrayDelete(
        transferDetails,
        setTransferDetails
    );

    const deleteRow = (e, type, outerIndex, innerIndex, nestedKey) => {
        e.preventDefault();

        if (type === "pax") {
            deletePaxItem(
                outerIndex,
                innerIndex !== undefined ? innerIndex : null,
                nestedKey
            );
        } else if (type === "transfer") {
            deleteTransferItem(
                outerIndex,
                innerIndex !== undefined ? innerIndex : null,
                nestedKey
            );
        }
    };

    const handleCheckBoxChange = (e, value) => {
        setSelectedTickets((prev) => {
            const newData = [...prev];
            const ticketId = value?.ticketId;

            if (e.target.checked) {
                if (!newData.find((tic) => tic.ticketId == ticketId)) {
                    newData.push(value);
                }
            } else {
                const index = newData.findIndex(
                    (tic) => tic.ticketId == ticketId
                );
                if (index !== -1) {
                    newData.splice(index, 1);
                }
            }
            return newData;
        });
    };

    const fetchdata = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/sales/activity/${activityId}/order/${orderId}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const {
                isPaxDetails,
                paxDetails,
                isTransferDetails,
                transferDetails,
                agentId,
                bookingType,
                isTicketDetails,
                ticketDetails,
                activity,
                orderItemId,
            } = response.data;

            setData((prev) => ({
                ...prev,
                isPaxDetails,
                isTransferDetails,
                agentId,
                bookingType,
                isTicketDetails,
                activity,
                orderItemId,
            }));
            setInititalPaxDetails(paxDetails);
            setPaxDetails(paxDetails);
            setInitialTransferDetails(transferDetails);
            setTransferDetails(transferDetails);
            setTicketDetails(ticketDetails);
            setSelectedTickets(ticketDetails);

            setIsPageLoading(false);
        } catch (e) {}
    };

    const calculateSum = async () => {
        try {
            let combinedTotalAmount = 0;
            let combinedVatAmount = 0;
            let combinedGovtCharge = 0;
            let combinedNetAmount = 0;
            let combinedQuantity = 0;
            let combinedTransferTotalAmount = 0;
            let combinedTransferVatAmount = 0;
            let combinedTransferGovtCharge = 0;
            let combinedTransferNetAmount = 0;
            let combinedTransferQuantity = 0;

            for (let i = 0; i < paxDetails.length; i++) {
                let detail = paxDetails[i];

                combinedVatAmount += Number(detail.vatAmount);
                combinedGovtCharge += Number(detail.govtChargeAmount || 0);
                combinedNetAmount += Number(detail.netAmount);
                combinedQuantity += Number(detail.quantity);
                combinedTotalAmount +=
                    Number(detail.govtChargeAmount || 0) +
                    Number(detail.netAmount || 0) +
                    Number(detail.vatAmount || 0);
            }

            for (let i = 0; i < transferDetails.length; i++) {
                let detail = transferDetails[i];

                combinedVatAmount += Number(detail.vatAmount);
                combinedGovtCharge += Number(detail.govtChargeAmount || 0);
                combinedNetAmount += Number(detail.netAmount);
                combinedQuantity += Number(detail.quantity);
                combinedTotalAmount +=
                    Number(detail.govtChargeAmount || 0) +
                    Number(detail.netAmount || 0) +
                    Number(detail.vatAmount || 0);
            }

            for (let i = 0; i < selectedTickets.length; i++) {
                let detail = ticketDetails.find((tick) => {
                    return selectedTickets[i]?.ticketId == tick.ticketId;
                });

                combinedVatAmount += Number(detail.vatAmount);
                combinedGovtCharge += Number(detail.govtChargeAmount || 0);
                combinedNetAmount += Number(detail.netAmount);
                combinedQuantity += Number(detail.quantity);
                combinedTotalAmount +=
                    Number(detail.govtChargeAmount || 0) +
                    Number(detail.netAmount || 0) +
                    Number(detail.vatAmount || 0);
            }

            setData((prev) => ({
                ...prev,
                totalAmount: combinedTotalAmount,
                netAmount: combinedNetAmount,
                vatAmount: combinedVatAmount,
                govtChargeAmount: combinedGovtCharge,
                quantity: combinedQuantity,
            }));
        } catch (err) {}
    };

    useEffect(() => {
        calculateSum();
    }, [paxDetails, transferDetails, selectedTickets]);

    useEffect(() => {
        fetchdata();
    }, []);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setError("");
            setIsLoading(true);

            // Make the POST request
            const response = await axios.post(
                "/attractions/sales/cancellation/add",
                {
                    bookingDetail: {
                        transferType: "without",
                        bookingType: data.bookingType,
                        paxDetails,
                    },
                    transferDetail: {
                        transferType: "shared",
                        bookingType: data.bookingType,
                        transferDetails,
                    },
                    ticketDetail: {
                        transferType: "without",
                        bookingType: data.bookingType,
                        ticketDetails: selectedTickets,
                    },
                    bookingType: data.bookingType,
                    agentId: data.agentId,
                    productId: activityId,
                    orderId,
                    orderItemId: data.orderItemId,
                    activityId: data.activity,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate(-1);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };
    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Activity Sales Return
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/hotels" className="text-textColor">
                        Attractions{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/orders" className="text-textColor">
                        Orders{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>B2B </span>
                    <span>{">"} </span>
                    <span>
                        {orderId?.slice(0, 3)}...{orderId?.slice(-3)}
                    </span>{" "}
                    <span>{">"} </span>
                    <span>Activity Sales Return </span>
                </div>
            </div>
            <form action="" onSubmit={handleSubmit}>
                <div className="p-3">
                    <div className="bg-white rounded p-6 shadow-sm">
                        {" "}
                        <div className="flex justify-end items-end  gap-[25px]">
                            <div className="text-center">
                                <span className="block text-[12px] text-grayColor font-medium">
                                    Quantity
                                </span>
                                <span className="font-[600] text-lg text-blue-600">
                                    {data?.quantity}
                                </span>
                            </div>{" "}
                            <div className="text-center">
                                <span className="block text-[12px] text-grayColor font-medium">
                                    Net Amount
                                </span>
                                <span className="font-[600] text-lg text-yellow-600">
                                    {data?.netAmount?.toFixed(2)} AED
                                </span>
                            </div>{" "}
                            <div className="text-center">
                                <span className="block text-[12px] text-grayColor font-medium">
                                    Vat Amount
                                </span>
                                <span className="font-[600] text-lg text-yellow-600">
                                    {data?.vatAmount?.toFixed(2)} AED
                                </span>
                            </div>{" "}
                            <div className="text-center">
                                <span className="block text-[12px] text-grayColor font-medium">
                                    Govt Charge
                                </span>
                                <span className="font-[600] text-lg text-yellow-600">
                                    {data?.govtChargeAmount?.toFixed(2)} AED
                                </span>
                            </div>{" "}
                            <div className="text-center">
                                <span className="block text-[12px] text-grayColor font-medium">
                                    Total Amount
                                </span>
                                <span className="font-[600] text-lg text-green-600">
                                    {data?.totalAmount?.toFixed(2)} AED
                                </span>
                            </div>
                        </div>
                        {data.isPaxDetails && (
                            <>
                                <div className="mt-4 grid grid-cols-2">
                                    <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                        <BsFillArrowRightCircleFill /> Purchase
                                        Data
                                    </h1>
                                </div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                        <tr>
                                            <th className="p-2 border w-[35px]"></th>
                                            <th className="font-[500] p-2 border">
                                                Type
                                            </th>
                                            <th className="font-[500] p-2 border">
                                                Quantity
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Net Amount
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Vat
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Govt Charge
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Total Amount
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {paxDetails?.map((detail, index) => (
                                            <tr
                                                key={index}
                                                className="border-b border-tableBorderColor"
                                            >
                                                <td className="p-2 border w-[35px] min-w-[35px]">
                                                    <div className="flex items-center justify-center">
                                                        <button
                                                            className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                            onClick={(e) => {
                                                                deleteRow(
                                                                    e,
                                                                    "pax",
                                                                    index
                                                                );
                                                            }}
                                                        >
                                                            -
                                                        </button>
                                                    </div>
                                                </td>
                                                {detail.transfer ===
                                                    "without" && (
                                                    <td className="border w-[140px] min-w-[140px] text-center">
                                                        {detail.paxType}
                                                    </td>
                                                )}
                                                {detail.transfer ===
                                                    "shared" && (
                                                    <td className="border w-[140px] min-w-[140px] text-center">
                                                        Shared
                                                    </td>
                                                )}{" "}
                                                {detail.transfer ===
                                                    "private" && (
                                                    <td className="border w-[140px] min-w-[140px] text-center">
                                                        {
                                                            detail?.vehicleType
                                                                ?.name
                                                        }
                                                    </td>
                                                )}
                                                <td className="border w-[140px] min-w-[140px]">
                                                    {" "}
                                                    <input
                                                        type="number"
                                                        value={
                                                            detail.quantity ||
                                                            ""
                                                        }
                                                        name="quantity"
                                                        onChange={(e) => {
                                                            handleDataChange(
                                                                e,
                                                                "pax",
                                                                index
                                                            );
                                                        }}
                                                        placeholder="Enter amount"
                                                        required
                                                    />
                                                </td>{" "}
                                                <td className="border w-[140px] min-w-[140px]">
                                                    {" "}
                                                    <input
                                                        type="number"
                                                        value={
                                                            detail?.netAmount ||
                                                            ""
                                                        }
                                                        name="netAmount"
                                                        onChange={(e) => {
                                                            handleDataChange(
                                                                e,
                                                                "pax",
                                                                index
                                                            );
                                                        }}
                                                        placeholder="Enter amount"
                                                        required
                                                    />
                                                </td>{" "}
                                                <td className="border w-[140px] min-w-[140px]">
                                                    {" "}
                                                    <input
                                                        type="number"
                                                        value={
                                                            detail.vatAmount ||
                                                            ""
                                                        }
                                                        name="vatAmount"
                                                        onChange={(e) => {
                                                            handleDataChange(
                                                                e,
                                                                "pax",
                                                                index
                                                            );
                                                        }}
                                                        placeholder="Enter amount"
                                                        required
                                                    />
                                                </td>{" "}
                                                <td className="border w-[140px] min-w-[140px]">
                                                    {" "}
                                                    <input
                                                        type="number"
                                                        value={
                                                            detail.govtChargeAmount ||
                                                            0
                                                        }
                                                        name="govtChargeAmount"
                                                        onChange={(e) => {
                                                            handleDataChange(
                                                                e,
                                                                "pax",
                                                                index
                                                            );
                                                        }}
                                                        placeholder="Enter amount"
                                                        required
                                                    />
                                                </td>{" "}
                                                <td className="border w-[140px] min-w-[140px]">
                                                    {" "}
                                                    <input
                                                        type="number"
                                                        value={
                                                            detail.totalAmount ||
                                                            ""
                                                        }
                                                        name="totalAmount"
                                                        onChange={(e) => {
                                                            // handleChange(
                                                            //     e,
                                                            //     index
                                                            // );
                                                        }}
                                                        placeholder="Enter amount"
                                                        required
                                                    />
                                                </td>{" "}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </>
                        )}
                        {data.isTicketDetails && (
                            <>
                                {" "}
                                <div className="mt-4 grid grid-cols-2">
                                    <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                        <BsFillArrowRightCircleFill /> Ticket
                                        Data
                                    </h1>
                                </div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Ticket No
                                            </th>
                                            <th className="font-[500] p-3">
                                                Lot No
                                            </th>
                                            <th className="font-[500] p-3">
                                                Ticket For
                                            </th>

                                            <th className="font-[500] p-3">
                                                Validity
                                            </th>

                                            <th className="font-[500] p-3">
                                                Ticket Price
                                            </th>
                                            <th className="font-[500] p-3">
                                                VAT
                                            </th>

                                            <th className="font-[500] p-3">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {ticketDetails?.map((ticket, index) => {
                                            return (
                                                <tr className="border-b border-tableBorderColor">
                                                    <td
                                                        className="p-3"
                                                        // onMouseDown={() =>
                                                        //     handleMouseDownOnTicketNumber({
                                                        //         loggedFrom: "tickets-list",
                                                        //     })
                                                        // }
                                                    >
                                                        {ticket?.ticketNo}
                                                    </td>
                                                    <td className="p-3">
                                                        {ticket?.lotNo}
                                                    </td>
                                                    <td className="p-3">
                                                        {ticket?.paxType}
                                                    </td>

                                                    <td className="p-3">
                                                        {ticket?.validity
                                                            ? formatDate(
                                                                  ticket?.validTill
                                                              )
                                                            : "N/A"}
                                                    </td>

                                                    <td className="p-3">
                                                        {ticket?.netAmount.toFixed(
                                                            2
                                                        )}{" "}
                                                        AED
                                                    </td>
                                                    <td className="p-3">
                                                        {ticket?.vatAmount.toFixed(
                                                            2
                                                        )}{" "}
                                                        AED
                                                    </td>

                                                    <td>
                                                        <input
                                                            type="checkbox"
                                                            name="isContractAvailable"
                                                            checked={
                                                                selectedTickets.some(
                                                                    (tick) =>
                                                                        ticket?.ticketId ===
                                                                        tick?.ticketId
                                                                ) || false
                                                            }
                                                            onChange={(e) => {
                                                                handleCheckBoxChange(
                                                                    e,
                                                                    ticket
                                                                );
                                                            }}
                                                            className="w-[17px] h-[17px]"
                                                            id="isContractAvailable"
                                                        />
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </>
                        )}
                        {data.isTransferDetails === true && (
                            <>
                                {" "}
                                <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                    <BsFillArrowRightCircleFill /> Transfer Data
                                </h1>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                        <tr>
                                            <th className="p-2 border w-[35px]"></th>
                                            <th className="font-[500] p-2 border">
                                                Type
                                            </th>
                                            <th className="font-[500] p-2 border">
                                                Quantity
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Net Amount
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Vat
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Govt Charge
                                            </th>{" "}
                                            <th className="font-[500] p-2 border">
                                                Total Amount
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {transferDetails?.map(
                                            (detail, index) => (
                                                <tr
                                                    key={index}
                                                    className="border-b border-tableBorderColor"
                                                >
                                                    <td className="p-2 border w-[35px] min-w-[35px]">
                                                        <div className="flex items-center justify-center">
                                                            <button
                                                                className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                                onClick={(
                                                                    e
                                                                ) => {
                                                                    deleteRow(
                                                                        e,
                                                                        "transfer",
                                                                        index
                                                                    );
                                                                }}
                                                            >
                                                                -
                                                            </button>
                                                        </div>
                                                    </td>
                                                    {detail.transfer ===
                                                        "shared" && (
                                                        <td className="border w-[140px] min-w-[140px] text-center">
                                                            Shared
                                                        </td>
                                                    )}{" "}
                                                    {detail.transfer ===
                                                        "private" && (
                                                        <td className="border w-[140px] min-w-[140px] text-center">
                                                            {
                                                                detail?.vehicleName
                                                            }
                                                        </td>
                                                    )}
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        {" "}
                                                        <input
                                                            type="number"
                                                            value={
                                                                detail.quantity ||
                                                                ""
                                                            }
                                                            name="quantity"
                                                            onChange={(e) => {
                                                                handleDataChange(
                                                                    e,
                                                                    "transfer",
                                                                    index
                                                                );
                                                            }}
                                                            placeholder="Enter amount"
                                                            required
                                                        />
                                                    </td>{" "}
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        {" "}
                                                        <input
                                                            type="number"
                                                            value={
                                                                detail?.netAmount ||
                                                                0
                                                            }
                                                            name="netAmount"
                                                            onChange={(e) => {
                                                                handleDataChange(
                                                                    e,
                                                                    "transfer",
                                                                    index
                                                                );
                                                            }}
                                                            placeholder="Enter amount"
                                                            required
                                                        />
                                                    </td>{" "}
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        {" "}
                                                        <input
                                                            type="number"
                                                            value={
                                                                detail.vatAmount ||
                                                                0
                                                            }
                                                            name="vatAmount"
                                                            onChange={(e) => {
                                                                handleDataChange(
                                                                    e,
                                                                    "transfer",
                                                                    index
                                                                );
                                                            }}
                                                            placeholder="Enter amount"
                                                            required
                                                        />
                                                    </td>{" "}
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        {" "}
                                                        <input
                                                            type="number"
                                                            value={
                                                                detail.govtChargeAmount ||
                                                                0
                                                            }
                                                            name="govtChargeAmount"
                                                            onChange={(e) => {
                                                                handleDataChange(
                                                                    e,
                                                                    "transfer",
                                                                    index
                                                                );
                                                            }}
                                                            placeholder="Enter amount"
                                                            required
                                                        />
                                                    </td>{" "}
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        {" "}
                                                        <input
                                                            type="number"
                                                            value={
                                                                detail.totalAmount ||
                                                                ""
                                                            }
                                                            name="totalAmount"
                                                            // onChange={(e) => {
                                                            //     handleChange(
                                                            //         e,
                                                            //         index
                                                            //     );
                                                            // }}
                                                            placeholder="Enter amount"
                                                            required
                                                        />
                                                    </td>{" "}
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </>
                        )}
                    </div>
                    {error && (
                        <span className="text-sm text-red-500 block mt-4">
                            {error}
                        </span>
                    )}
                    <div className="p-5">
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                // onClick={() => setIsInventoryModal(false)}
                            >
                                Cancel
                            </button>
                            <button className="w-[160px]">
                                {isLoading ? <BtnLoader /> : "Add "}
                            </button>
                        </div>
                    </div>{" "}
                </div>
            </form>
        </div>
    );
}

export default ActivitySalesReturnPage;
