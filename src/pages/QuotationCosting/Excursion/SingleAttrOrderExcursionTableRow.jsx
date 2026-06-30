import React, { useEffect, useState } from "react";
import moment from "moment";
import { MdNoTransfer } from "react-icons/md";
import { FaBus } from "react-icons/fa";
import { AiFillEye } from "react-icons/ai";
import { FiDownload } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "../../../axios";
import { config } from "../../../constants";
import { BtnLoader } from "../../../components";
import { AttractionOrdersTicketsModal } from "../../../features/Attractions";

export default function SingleAttrOrderExcursionTableRow({
    orderItem,
    section,
    order,
    setOrder,
}) {
    const [isTicketsListModalOpen, setIsTicketsListModalOpen] = useState(false);
    const { orderId } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const [isBookingConfirmationModalOpen, setIsBookingConfirmationModalOpen] =
        useState(false);
    const [isBookingCancellationModalOpen, setIsBookingCancellationModalOpen] =
        useState(false);
    const [isInventoryPurchaseModal, setIsInventoryPurchaseModal] =
        useState(false);
    const [isSalesReturnModal, setIsSalesReturnModal] = useState(false);
    const [isStatusLoading, setIsStatusLoading] = useState(false);
    const [orderData, setOrderData] = useState({
        status: orderItem?.status,
        bookingConfirmationNumber: orderItem?.bookingConfirmationNumber,
        drivers: orderItem?.drivers || [],
        driversRequired: 0,
    });
    const [downLoaidng, setDownLoaidng] = useState(false);

    const handleDownloadTickets = async () => {
        try {
            setDownLoaidng(true);
            let pdfBuffer;
            if (section === "b2b") {
                pdfBuffer = await axios.get(
                    `/quotation/excursions/orders/${order?._id}/orderItems/${orderItem?._id}/tickets`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                        responseType: "arraybuffer",
                    }
                );
            } else if (section === "b2c") {
                pdfBuffer = await axios.get(
                    `/attractions/orders/b2c/${order?._id}/orderItems/${orderItem?._id}/tickets`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                        responseType: "arraybuffer",
                    }
                );
            }

            console.log(pdfBuffer, "pdfBuffer");
            const blob = new Blob([pdfBuffer.data], {
                type: "application/pdf",
            });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download = `${order?._id}.pdf`;
            document.body.appendChild(link);
            link.click();

            setDownLoaidng(false);
        } catch (err) {
            setDownLoaidng(false);

            console.log(err);
        }
    };

    useEffect(() => {
        setOrderData((prev) => {
            return {
                ...prev,
                status: orderItem?.status,
                bookingConfirmationNumber: orderItem?.bookingConfirmationNumber,
            };
        });
    }, [order, orderItem]);
    console.log(order, "order");

    return (
        <tr>
            <td className="p-3">
                <div className="flex gap-3">
                    <div className="w-[80px] max-h-[50px] rounded overflow-hidden">
                        <img
                            src={
                                config.SERVER_URL +
                                orderItem?.attraction?.images[0]
                            }
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <span className="font-[500] block mt-1">
                            {orderItem?.activity?.name}{" "}
                            <span className="capitalize">
                                ({orderItem?.bookingType})
                            </span>
                        </span>
                        <span className="block mt-1">
                            {orderItem?.attraction?.title}
                        </span>
                    </div>
                </div>
            </td>
            <td className="p-3">
                {moment(orderItem?.date).format("MMM D, YYYY")}
            </td>
            <td className="p-3">
                {orderItem?.adultsCount} ADT, {orderItem?.childrenCount} CHD,{" "}
                {orderItem?.infantCount} INF
            </td>
            <td className="p-3 capitalize">{orderItem?.type}</td>
            <td className="p-3">
                {orderItem?.type === "excursion-transfer" ? (
                    orderItem?.transferType === "without" ? (
                        <span className="flex items-center gap-[7px] mt-2 capitalize">
                            <MdNoTransfer /> {orderItem?.transferType} Transfer
                        </span>
                    ) : (
                        <div>
                            <span className="flex items-center gap-[7px] mt-2 capitalize">
                                <FaBus /> {orderItem?.transferType} Transfer
                            </span>
                            <div>
                                {orderItem?.transferType === "private" &&
                                    orderItem?.privateTransfers?.map(
                                        (transfer, index) => {
                                            return (
                                                <span
                                                    key={index}
                                                    className="block mt-[6px]"
                                                >
                                                    {transfer?.name} x{" "}
                                                    {transfer?.count}
                                                </span>
                                            );
                                        }
                                    )}
                            </div>
                        </div>
                    )
                ) : (
                    "N/A"
                )}
            </td>
            <td className="p-3">
                {orderItem?.bookingType === "booking" &&
                orderItem?.status === "confirmed" ? (
                    <div className="flex items-center gap-2">
                        <span className="bg-[#f3f6f9] py-1 px-2 text-sm rounded cursor-pointer">
                            {orderItem?.bookingConfirmationNumber || "N/A"}
                        </span>
                        <button
                            className="h-auto bg-transparent text-[#333] text-lg"
                            onClick={handleDownloadTickets}
                        >
                            <FiDownload />
                        </button>
                    </div>
                ) : orderItem?.bookingType === "ticket" &&
                  orderItem?.status === "booked" ? (
                    <div className="flex items-center gap-2">
                        <button
                            className="h-auto bg-transparent text-[#333] text-lg"
                            onClick={() => setIsTicketsListModalOpen(true)}
                        >
                            <AiFillEye />
                        </button>
                        {downLoaidng ? (
                            <BtnLoader />
                        ) : (
                            <button
                                className="h-auto bg-transparent text-[#333] text-lg cursor-pointer"
                                onClick={handleDownloadTickets}
                            >
                                <FiDownload />
                            </button>
                        )}
                    </div>
                ) : (
                    "N/A"
                )}
                {isTicketsListModalOpen === true && (
                    <AttractionOrdersTicketsModal
                        setIsTicketsListModalOpen={setIsTicketsListModalOpen}
                        adultTickets={orderItem?.ticketDetails?.adultTickets}
                        childTickets={orderItem?.ticketDetails?.childTickets}
                        infantTickets={orderItem?.ticketDetails?.infantTickets}
                    />
                )}
            </td>
            <td className="p-3">{orderItem?.grandTotal?.toFixed(2)} AED</td>
            <td className="p-3">
                {" "}
                <span
                    className={
                        "text-[12px] capitalize px-3 rounded py-[2px] font-medium " +
                        (orderData?.status === "cancelled"
                            ? "bg-[#f065481A] text-[#f06548]"
                            : orderData?.status === "confirmed"
                            ? "text-[#0ab39c] bg-[#0ab39c1A]"
                            : "bg-[#f7b84b1A] text-[#f7b84b]")
                    }
                >
                    {orderData?.status}
                </span>
            </td>{" "}
            {/* {orderItem?.bookingType === "booking" ? (
                <td
                    className="p-3"
                    onClick={() => {
                        setIsInventoryPurchaseModal(true);
                    }}
                >
                    <button className="px-3 bg-orange-500">+ Purchase</button>
                </td>
            ) : (
                <td>N/A</td>
            )} */}
            <td>N/A</td>
            {/* {orderItem?.bookingType === "booking" ? ( */}
            <td
                className="p-3"
                // onClick={() => {
                //     setIsSalesReturnModal(true);
                // }}
            >
                {" "}
                {/* <Link to={`sales-return/${orderItem?._id}`}>
                    <button className="px-3 bg-orange-500">
                        + Sales Return
                    </button>
                </Link> */}
                N/A
            </td>
            <td className="p-3">
                {orderData?.status === "booked" && (
                    <div onClick={(e) => e.stopPropagation()}>
                        <select
                            className="h-[35px] py-0 w-[90px] mt-5"
                            onChange={(e) => {
                                // if (e.target.value === "confirm") {
                                //     setIsBookingConfirmationModalOpen(true);
                                // } else if (e.target.value === "cancel") {
                                //     e.target.value = e.target.value;
                                //     setIsBookingCancellationModalOpen(true);
                                // }
                            }}
                            value={orderData.status}
                        >
                            <option value="" hidden>
                                Booked
                            </option>
                            {/* <option value="confirm">Confirm</option>
                            <option value="cancel">Cancel</option> */}
                        </select>
                    </div>
                )}

                {orderData?.status === "confirmed" && (
                    <div onClick={(e) => e.stopPropagation()}>
                        <select
                            className="h-[35px] py-0 w-[90px] mt-5"
                            onChange={(e) => {
                                if (e.target.value === "confirm") {
                                    setIsBookingConfirmationModalOpen(true);
                                } else if (e.target.value === "cancel") {
                                    e.target.value = e.target.value;
                                    setIsBookingCancellationModalOpen(true);
                                }
                            }}
                            value={orderData.status}
                        >
                            {" "}
                            <option value="">Select</option>
                            <option value="cancel">Cancel</option>
                        </select>
                    </div>
                )}
            </td>
            {/* {isBookingConfirmationModalOpen && (
                <BookingConfirmationModal
                    setIsBookingConfirmationModalOpen={
                        setIsBookingConfirmationModalOpen
                    }
                    setOrderData={setOrderData}
                    orderId={order?._id}
                    bookingId={orderItem?._id}
                    orderedBy={section}
                />
            )}
            {isBookingCancellationModalOpen && (
                <ActivityCancellationModal
                    setIsBookingConfirmationModalOpen={
                        setIsBookingCancellationModalOpen
                    }
                    setOrderData={setOrder}
                    orderId={order?._id}
                    bookingId={orderItem?._id}
                    orderedBy={section}
                    order={order}
                />
            )}
            {isInventoryPurchaseModal && (
                <AddInventoryPurchaseOrderModal
                    setIsBookingConfirmationModalOpen={
                        setIsInventoryPurchaseModal
                    }
                    activity={orderItem}
                    activityId={orderItem?.activity?._id}
                    orderId={order?._id}
                    type={"booking"}
                    productType={"attraction"}
                    itemType={"order"}
                />
            )}
            {isSalesReturnModal && (
                <SalesReturnOrderModal
                    setIsBookingConfirmationModalOpen={setIsSalesReturnModal}
                    activity={orderItem}
                    activityId={orderItem?.activity?._id}
                    orderId={order?._id}
                    bookingType={orderItem.bookingType}
                    productType={"attraction"}
                    itemType={"order"}
                    agentId={order.reseller?._id}
                />
            )} */}
        </tr>
    );
}
