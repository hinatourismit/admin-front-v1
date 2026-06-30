import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AiOutlineCloudDownload } from "react-icons/ai";
import moment from "moment";

import { BtnLoader, PageLoader } from "../../components";
import axios from "../../axios";
import { config } from "../../constants";
import SingleInventoryUploadTable from "../../features/Accounts/componenets/SingleAccountsDetailsTable";
import { SingleAttractionTicketTableRow } from "../../features/Attractions";
import SingleAttractionCnacellationTicketTable from "../../features/Attractions/components/SingleAttractionCnacellationTicketTable";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import useDynamicDetailsUpdater from "../../hooks/useDynamicAmountUpdater";
import useDynamicArrayDelete from "../../hooks/useDynamicArrayDelete";

function AccountAttractionCancellationPage() {
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [data, setData] = useState({
        date: "",
        productType: "",
        itemType: "",
        isInventorized: "",
        totalAmount: "",
        netAmount: "",
        vatAmount: "",
        govtChargeAmount: "",
        quantity: "",
        cancellationType: "all",
    });

    const [details, setDetails] = useState([]);
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const [tickets, setTickets] = useState([]);
    const [selectedTickets, setSelectedTickets] = useState([]);
    const [initalData, setInitalData] = useState({});
    const [initalTickets, setInitalTickets] = useState([]);
    const [initalDetails, setInitalDetails] = useState([]);
    const [selectedDetails, setSelectedDetails] = useState([]);
    const [cancellationData, setCancellationData] = useState({});
    const navigate = useNavigate();

    const handleCheckBoxChange = (e, value) => {
        setSelectedTickets((prev) => {
            const newData = [...prev];
            const ticketId = value?.ticket._id;

            if (e.target.checked) {
                if (!newData.find((tic) => tic.ticketId == ticketId)) {
                    newData.push({
                        paxType: value.paxType,
                        ticketId: ticketId,
                        totalAmount: value.totalAmount,
                        netAmount: value.netAmount,
                        vatAmount: value.vatAmount,
                        quantity: value.quantity,

                        govtChargeAmount: value.govtChargeAmount,
                        ticketCost: value.ticketCost,
                    });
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

    const fetchinitalData = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/inventory/single/purchase/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const {
                date,
                productType,
                itemType,
                isInventorized,
                totalAmount,
                netAmount,
                vatAmount,
                govtChargeAmount,
                quantity,
                status,
                supportingDoc,
                transferType,
                bookingType,
                productId,
            } = response.data;

            setInitalData({
                date,
                productType,
                itemType,
                isInventorized,
                totalAmount,
                netAmount,
                vatAmount,
                govtChargeAmount,
                quantity,
                status,
                transferType,
                bookingType,
                productId,
            });

            setData({
                date,
                productId,
                productType,
                itemType,
                isInventorized,
                totalAmount,
                netAmount,
                vatAmount,
                govtChargeAmount,
                quantity,
                status,
                transferType,
                bookingType,
            });

            setDetails(supportingDoc);
            setSelectedDetails(supportingDoc);
            setInitalDetails(supportingDoc);

            setTickets(() => {
                return supportingDoc?.map((ticket) => ({
                    ...ticket,
                    ticketId: ticket?.ticketId?._id,
                    ticket: ticket?.ticketId,
                }));
            });

            setSelectedTickets(() => {
                return supportingDoc?.map((ticket) => ({
                    ...ticket,
                    ticketId: ticket?.ticketId?._id,
                }));
            });

            setInitalTickets(() => {
                return supportingDoc?.map((ticket) => ({
                    ...ticket,
                    ticketId: ticket?.ticketId?._id,
                    ticket: ticket.ticketId,
                }));
            });

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const deletePaxItem = useDynamicArrayDelete(
        details,
        setDetails,
        initalDetails
    );

    const deleteRow = (e, type, outerIndex, innerIndex, nestedKey) => {
        e.preventDefault();

        if (type === "pax") {
            deletePaxItem(
                outerIndex,
                innerIndex !== undefined ? innerIndex : null,
                nestedKey
            );
        }
    };

    const updatePaxField = useDynamicDetailsUpdater(
        details,
        setDetails,
        initalDetails
    );
    // const updateTransferField = useDynamicDetailsUpdater(
    //     transferDetails,
    //     setTransferDetails
    // );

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
            }
            // else {
            //     updateTransferField(e, index, innerIndex);
            // }
        } catch (error) {
            console.log(error);
            // Check if error is an instance of Error
            const errorMessage =
                error instanceof Error
                    ? error.message
                    : error?.response?.data?.error ||
                      "Something went wrong, Try again";

            setError(errorMessage);
        }
    };

    const handleTicketSum = () => {
        try {
            let combinedTotalAmount = 0;
            let combinedVatAmount = 0;
            let combinedGovtCharge = 0;
            let combinedNetAmount = 0;
            let combinedQuantity = selectedTickets.length;
            selectedTickets.map((ticket) => {
                const findTicket = tickets.find((tick) => {
                    return tick?.ticket?._id == ticket.ticketId;
                })?.ticket;

                combinedVatAmount += Number(findTicket.vat || 0);
                combinedGovtCharge += Number(findTicket.govtCharge || 0);
                combinedNetAmount +=
                    Number(findTicket.totalCost || 0) -
                    Number(findTicket.vat || 0);
                combinedTotalAmount +=
                    Number(findTicket.totalCost || 0) +
                    Number(findTicket.govtCharge || 0);
            });

            setData((prev) => ({
                ...prev,
                totalAmount: combinedTotalAmount,
                netAmount: combinedNetAmount,
                vatAmount: combinedVatAmount,
                govtChargeAmount: combinedGovtCharge,
                quantity: combinedQuantity,
            }));
        } catch (e) {}
    };

    const calculateSum = async () => {
        try {
            let combinedTotalAmount = 0;
            let combinedVatAmount = 0;
            let combinedGovtCharge = 0;
            let combinedNetAmount = 0;
            let combinedQuantity = 0;

            for (let i = 0; i < details.length; i++) {
                let detail = details[i];

                combinedVatAmount += Number(detail.vatAmount);
                combinedGovtCharge += Number(detail.govtChargeAmount);
                combinedNetAmount += Number(detail.netAmount);
                combinedQuantity += Number(detail.quantity);
                combinedTotalAmount +=
                    Number(detail.govtChargeAmount) +
                    Number(detail.netAmount) +
                    Number(detail.vatAmount);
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

    const cancellationDataChange = () => {
        try {
            setDetails(initalDetails);
            // setData(initalData);
            setSelectedTickets(initalTickets);
        } catch (err) {}
    };

    useEffect(() => {
        cancellationDataChange();
    }, [data.cancellationType]);

    useEffect(() => {
        fetchinitalData();
    }, []);

    useEffect(() => {
        if (
            data?.bookingType === "ticket" &&
            data?.transferType === "without"
        ) {
            handleTicketSum();
        } else {
            calculateSum();
        }
    }, [selectedTickets, details]);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);

            // Make the POST request
            const response = await axios.post(
                "/attractions/inventory/purchase/cancellation/add",
                {
                    details,
                    bookingType: data.bookingType,
                    transferType: data.transferType,
                    purchaseEntryId: id,
                    cancellationType: data.cancellationType,
                    selectedTickets,
                    activityId: data.productId,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate(-1);
        } catch (err) {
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
                    Single Purchase Cancellation Marking
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/inventory/purchase" className="text-textColor">
                        Inventory Purchase{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to={`${id}`} className="text-textColor">
                        Cancellation
                    </Link>
                </div>
            </div>

            {isPageLoading ? (
                <PageLoader />
            ) : (
                <div>
                    <div className="p-6">
                        <div className="bg-white p-4 shadow-sm rounded">
                            <div className="mt-4 grid grid-cols-2">
                                <div>
                                    <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                        <BsFillArrowRightCircleFill /> Purchase
                                        Data
                                    </h1>
                                    <div className="flex items-center gap-[25px]">
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Quantity
                                            </span>
                                            <span className="font-[600] text-lg text-blue-600">
                                                {initalData?.quantity}
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Net Amount
                                            </span>
                                            <span className="font-[600] text-lg text-yellow-600">
                                                {initalData?.netAmount?.toFixed(
                                                    2
                                                )}{" "}
                                                AED
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Vat Amount
                                            </span>
                                            <span className="font-[600] text-lg text-yellow-600">
                                                {initalData?.vatAmount?.toFixed(
                                                    2
                                                )}{" "}
                                                AED
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Govt Charge
                                            </span>
                                            <span className="font-[600] text-lg text-yellow-600">
                                                {initalData?.govtChargeAmount?.toFixed(
                                                    2
                                                )}{" "}
                                                AED
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Total Amount
                                            </span>
                                            <span className="font-[600] text-lg text-green-600">
                                                {initalData?.totalAmount?.toFixed(
                                                    2
                                                )}{" "}
                                                AED
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                        <BsFillArrowRightCircleFill />{" "}
                                        Cancellation Data
                                    </h1>
                                    <div className="flex items-center gap-[25px]">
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
                                                {data?.netAmount} AED
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Vat Amount
                                            </span>
                                            <span className="font-[600] text-lg text-yellow-600">
                                                {data?.vatAmount} AED
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Govt Charge
                                            </span>
                                            <span className="font-[600] text-lg text-yellow-600">
                                                {data?.govtChargeAmount} AED
                                            </span>
                                        </div>{" "}
                                        <div className="text-center">
                                            <span className="block text-[12px] text-grayColor font-medium">
                                                Total Amount
                                            </span>
                                            <span className="font-[600] text-lg text-green-600">
                                                {data?.totalAmount} AED
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <h1 className="font-[600] flex items-center gap-[10px] text-[15px] my-5">
                                <BsFillArrowRightCircleFill /> Cancellation Data
                            </h1>
                            <div className="mt-4 grid grid-cols-3">
                                <div>
                                    <label htmlFor="">Reversal Type *</label>
                                    <select
                                        name="cancellationType"
                                        value={data.cancellationType || ""}
                                        onChange={handleChange}
                                        id=""
                                        required
                                    >
                                        <option value="all ">
                                            Full Reversal
                                        </option>
                                        <option value="manual">
                                            Partial Reversal
                                        </option>
                                    </select>
                                </div>
                            </div>
                            {/* <div className="flex items-start justify-between gap-[20px]"> */}{" "}
                            <form action="" onSubmit={handleSubmit}>
                                {data.cancellationType === "manual" && (
                                    <div className="p-3">
                                        {details &&
                                        data?.transferType === "without" &&
                                        data?.bookingType === "ticket" ? (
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
                                                            Status
                                                        </th>
                                                        <th className="font-[500] p-3">
                                                            Ticket Cost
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
                                                    {tickets?.map(
                                                        (ticket, index) => {
                                                            return (
                                                                <SingleAttractionCnacellationTicketTable
                                                                    key={index}
                                                                    ticket={
                                                                        ticket
                                                                    }
                                                                    handleCheckBoxChange={
                                                                        handleCheckBoxChange
                                                                    }
                                                                    selectedTickets={
                                                                        selectedTickets
                                                                    }
                                                                />
                                                            );
                                                        }
                                                    )}
                                                </tbody>
                                            </table>
                                        ) : (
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
                                                    {details?.map(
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
                                                                                    "pax",
                                                                                    index
                                                                                );
                                                                            }}
                                                                        >
                                                                            -
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                                {data.transferType ===
                                                                    "without" && (
                                                                    <td className="border w-[140px] min-w-[140px] text-center">
                                                                        {
                                                                            detail.paxType
                                                                        }
                                                                    </td>
                                                                )}
                                                                {data.transferType ===
                                                                    "shared" && (
                                                                    <td className="border w-[140px] min-w-[140px] text-center">
                                                                        Shared
                                                                    </td>
                                                                )}{" "}
                                                                {data.transferType ===
                                                                    "private" && (
                                                                    <td className="border w-[140px] min-w-[140px] text-center">
                                                                        {
                                                                            detail
                                                                                ?.vehicleType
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
                                                                        onChange={(
                                                                            e
                                                                        ) => {
                                                                            handleDataChange(
                                                                                e,
                                                                                data.transferType ===
                                                                                    "without"
                                                                                    ? "pax"
                                                                                    : "transfer",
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
                                                                        onChange={(
                                                                            e
                                                                        ) => {
                                                                            handleDataChange(
                                                                                e,
                                                                                data.transferType ===
                                                                                    "without"
                                                                                    ? "pax"
                                                                                    : "transfer",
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
                                                                        onChange={(
                                                                            e
                                                                        ) => {
                                                                            handleDataChange(
                                                                                e,
                                                                                data.transferType ===
                                                                                    "without"
                                                                                    ? "pax"
                                                                                    : "transfer",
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
                                                                        onChange={(
                                                                            e
                                                                        ) => {
                                                                            handleDataChange(
                                                                                e,
                                                                                data.transferType ===
                                                                                    "without"
                                                                                    ? "pax"
                                                                                    : "transfer",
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
                                                                        onChange={(
                                                                            e
                                                                        ) => {
                                                                            handleChange(
                                                                                e,
                                                                                index
                                                                            );
                                                                        }}
                                                                        placeholder="Enter amount"
                                                                        required
                                                                    />
                                                                </td>{" "}
                                                            </tr>
                                                        )
                                                    )}
                                                </tbody>
                                            </table>
                                        )}
                                    </div>
                                )}{" "}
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
                            </form>
                            {/* </div> */}
                        </div>
                    </div>{" "}
                </div>
            )}
        </div>
    );
}

export default AccountAttractionCancellationPage;
