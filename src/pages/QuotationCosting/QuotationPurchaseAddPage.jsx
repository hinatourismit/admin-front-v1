import React, { useEffect, useState, useCallback, useRef } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { FiDownload, FiMail } from "react-icons/fi";
import { BiShow } from "react-icons/bi";
import axios from "../../axios";
import { BtnLoader, PageLoader, SelectDropdown } from "../../components";
import { config } from "../../constants";
import { GiConfirmed } from "react-icons/gi";
import QuotationConfirmModal from "../../features/Quotation/QuotationConfirmModal";
import { BiCheck } from "react-icons/bi";
import { formatDate } from "../../utils";
import { toast } from "../../utils/toast";
import { useHandleClickOutside } from "../../hooks";
import { MdClose } from "react-icons/md";
import { AiFillEye } from "react-icons/ai";
import PurshaseEntriesListModal from "./PurshaseEntriesListModal";
function buildAmendmentArray(amendment) {
    const result = [];

    // Hotels
    amendment?.hotelQuotation?.stays?.forEach((stay) => {
        stay?.selected &&
            stay?.hotels?.forEach((hotel) => {
                result.push({
                    type: "hotel",
                    name: hotel?.hotelName || "N/A",
                    _id: hotel?._id,
                    hotelId: hotel?.hotelId,
                    fromDate: hotel?.checkInDate || null,
                    toDate: hotel?.checkOutDate || null,
                    // adultTotal: hotel?.roomOccupancies?.find(
                    //     (r) => r.occupancyShortName === "SGL"
                    // )?.price,
                    cancellationType: hotel?.cancellationType,
                    isCustomHotelMarkup: hotel?.isCustomHotelMarkup,
                    boardTypeCode: hotel?.boardTypeCode,
                    roomTypeId: hotel?.roomTypeId,
                    roomOccupancies: hotel?.roomOccupancies,
                    occupancyRoomCount: stay?.occupancyRoomCount,
                    orderId: hotel?.order,
                    canPurchase: true,
                });
            });
    });

    // Excursions
    amendment?.excursionQuotation?.excursions?.forEach((exc) => {
        exc?.excursionType !== "transfer" &&
            result.push({
                type: "excursion",
                name: exc?.excursionName || "N/A",
                _id: exc?._id,
                excursionId: exc?.excursionId,
                excursionType: exc?.excursionType,
                bookingType: exc?.bookingType,
                fromDate: amendment?.checkInDate || null,
                toDate: amendment?.checkInDate || null,
                value: exc.value,
                vehicleType: exc?.vehicleType || [],
                adultPrice: exc?.adultPrice || 0,
                childPrice: exc?.childPrice || 0,
                adultCost: exc?.adultCost || 0,
                childCost: exc?.childCost || 0,
                adultMarketMarkup: exc?.adultMarketMarkup || 0,
                pvtTransferMarketMarkup: exc?.pvtTransferMarketMarkup || 0,
                pvtTransferCost: exc?.pvtTransferCost || 0,
                pvtTransferPrice: exc?.pvtTransferPrice || 0,
                transferType: exc?.transferType,
                isCustomPrice: exc?.isCustomPrice,
                orderId:
                    exc?.order &&
                    exc?.order?.activities?.some(
                        (act) =>
                            act.activity === exc?.excursionId &&
                            act.type === "excursion",
                    ) &&
                    exc?.order?._id,
                canPurchase: true,
            });

        exc?.transferType !== "without" &&
            !(
                exc?.transferType === "shared" &&
                exc?.excursionType === "ticket"
            ) &&
            result.push({
                type: "excursion-transfer",
                name: exc?.excursionName || "N/A",
                _id: exc?._id,
                excursionId: exc?.excursionId,
                excursionType: exc?.excursionType,
                bookingType: exc?.bookingType,
                fromDate: amendment?.checkInDate || null,
                toDate: amendment?.checkInDate || null,
                value: exc.value,
                vehicleType: exc?.vehicleType || [],
                adultPrice: exc?.adultPrice || 0,
                childPrice: exc?.childPrice || 0,
                adultCost: exc?.adultCost || 0,
                childCost: exc?.childCost || 0,
                adultMarketMarkup: exc?.adultMarketMarkup || 0,
                pvtTransferMarketMarkup: exc?.pvtTransferMarketMarkup || 0,
                pvtTransferCost: exc?.pvtTransferCost || 0,
                pvtTransferPrice: exc?.pvtTransferPrice || 0,
                transferType: exc?.transferType,
                isCustomPrice: exc?.isCustomPrice,
                canPurchase: exc?.hasOrders
                    ? true
                    : exc?.excursionType === "transfer",
                linkedOrderId: undefined,
                orderId:
                    exc?.order &&
                    exc?.order?.activities?.some(
                        (act) =>
                            act.activity === exc?.excursionId &&
                            act.type === "excursion-transfer",
                    ) &&
                    exc?.order?._id,
            });
    });

    // Guides
    amendment?.guideQuotation?.guides?.forEach((guide) => {
        result.push({
            type: "guide",
            name: guide?.name || "N/A",
            _id: guide?._id,
            fromDate: guide?.fromDate || null,
            toDate: guide?.toDate || null,
        });
    });

    // Optional Tours (excSupplementQuotation)
    amendment?.excSupplementQuotation?.excursions?.forEach((exc) => {
        result.push({
            type: "excSupplementQuotation",
            name: exc?.excursionName || "N/A",
            _id: exc?._id,
            fromDate: exc?.date || null,
            toDate: exc?.date || null,
        });
    });

    // Transfers
    amendment?.transferQuotation?.stayTransfers?.forEach((stayTransfer) => {
        stayTransfer?.transfers?.forEach((transfer) => {
            result.push({
                type: "transfer",
                name:
                    transfer?.transferFromHubName && transfer?.transferToHubName
                        ? `${transfer.transferFromHubName} → ${transfer.transferToHubName}`
                        : "N/A",
                _id: transfer?._id,
                fromDate: transfer?.date || null,
                toDate: transfer?.date || null,
            });
        });
    });

    // Visa
    if (amendment?.visa) {
        result.push({
            type: "visa",
            name: amendment.visa?.name || "Visa",
            _id: amendment.visa?._id,
            fromDate: amendment.visa?.fromDate || null,
            toDate: amendment.visa?.toDate || null,
        });
    }

    amendment?.mealQuotation?.meals?.forEach((meal) => {
        result.push({
            type: "meal",
            name: meal?.mealName || "N/A",
            _id: meal?._id,
            mealId: meal?.mealId,
            fromDate: amendment?.checkInDate || null,
            toDate: amendment?.checkInDate || null,
            adultPrice: meal?.adultPrice || 0,
            childPrice: meal?.childPrice || 0,
            adultCost: meal?.adultCost || 0,
            childCost: meal?.childCost || 0,
            adultMarketMarkup: meal?.adultMarketMarkup || 0,
            isCustomPrice: meal?.isCustomPrice,
            canPurchase: true,
            orderId: null,
        });
    });

    return result;
}
export default function QuotationPurchaseAddPage() {
    const [quotation, setQuotation] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isModal, setIsModal] = useState(false);
    const [selectedAmendment, setSelectedAmendment] = useState([]);
    const [amendment, setAmendment] = useState(null);

    const [disabled, setDisabled] = useState(true);

    console.log(selectedAmendment);

    const { quotationNumber } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchQuotaionDetails = useCallback(async () => {
        try {
            setIsLoading(true);
            const { data } = await axios.get(
                `/quotations/costing/single/purchase/${quotationNumber}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );
            setQuotation(data);

            data?.amendmentscosting.length === 1 &&
                data?.amendmentscosting[0]?._id === data?.confirmedAmendment &&
                setSelectedAmendment(
                    buildAmendmentArray(data?.amendmentscosting[0]),
                );

            const amendment = data?.amendmentscosting.find(
                (amend) => amend._id === data.confirmedAmendment,
            );

            setAmendment(amendment);

            setDisabled(!["approved", "confirmed"].includes(amendment?.status));
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    }, [jwtToken, quotationNumber]);

    useEffect(() => {
        fetchQuotaionDetails();
    }, [fetchQuotaionDetails]);

    if (isLoading) {
        return <PageLoader />;
    }

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Quotation Purchase Add
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Quotation</span>
                    <span>{">"} </span>
                    <span>Details</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Amendment Entries</h1>
                    </div>
                    {isLoading ? (
                        <PageLoader />
                    ) : quotation?.amendmentscosting?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            <span className="text-sm  text-grayColor block mt-[6px]">
                                Oops.. No Quotation found
                            </span>
                        </div>
                    ) : (
                        selectedAmendment && (
                            <div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                No.
                                            </th>
                                            <th className="font-[500] p-3">
                                                From Date
                                            </th>
                                            <th className="font-[500] p-3">
                                                To Date
                                            </th>
                                            <th className="font-[500] p-3">
                                                Type
                                            </th>
                                            <th className="font-[500] p-3">
                                                Name
                                            </th>
                                            <th className="font-[500] p-3">
                                                Purchase Entries
                                            </th>
                                            {/* <th className="font-[500] p-3">
                                                Adult Price
                                            </th> */}
                                            <th className="font-[500] p-3">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {selectedAmendment?.map(
                                            (entry, index) => (
                                                <SingleEntry
                                                    key={index}
                                                    index={index}
                                                    entry={entry}
                                                    amendment={amendment}
                                                    quotation={quotation}
                                                    setSelectedAmendment={
                                                        setSelectedAmendment
                                                    }
                                                    jwtToken={jwtToken}
                                                    disabled={disabled}
                                                />
                                            ),
                                        )}
                                    </tbody>
                                </table>

                                {/* <div className="p-4">
                                <Pagination
                                    limit={filters?.limit}
                                    skip={filters?.skip}
                                    total={filters?.totalAttractions}
                                    incOrDecSkip={(number) => {
                                        let params = prevSearchParams();
                                        setSearchParams({
                                            ...params,
                                            skip: filters.skip + number + 1,
                                        });
                                    }}
                                    updateSkip={(skip) => {
                                        let params = prevSearchParams();
                                        setSearchParams({
                                            ...params,
                                            skip: skip + 1,
                                        });
                                    }}
                                />
                            </div> */}
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}

const SingleEntry = ({
    index,
    entry,
    amendment,
    quotation,
    setSelectedAmendment,
    jwtToken,
    disabled,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isPurchaseEntriesModalOpen, setIsPurchaseEntriesModalOpen] =
        useState(false);

    const handlePurchase = (entry) => {
        entry.type === "hotel" && handlePurchaseForHotel(entry);
        (entry.type === "excursion" ||
            entry.type === "excursion-transfer" ||
            entry.type === "meal") && setIsModalOpen(true);
    };

    const handlePurchaseForHotel = async (entry) => {
        try {
            setIsLoading(true);

            if (!amendment) toast.error("No confirmed amendment found");
            const payload = {
                _id: entry._id,
                resellerId: amendment?.reseller,
                boardTypeCode: entry.boardTypeCode,
                roomTypeId: entry.roomTypeId,
                roomOccupancies: entry.roomOccupancies,
                occupancyRoomCount: entry.occupancyRoomCount,
                isCustomHotelMarkup: entry.isCustomHotelMarkup,
                quotationId: quotation._id,
                amendmentId: amendment._id,
                createdBy: quotation.createdBy,
                searchQuery: {
                    id: entry.hotelId,
                    suggestionType: "HOTEL",
                    checkInDate: entry.fromDate,
                    checkOutDate: entry.toDate,
                    noOfAdults: amendment.noOfAdults,
                    noOfChildren: amendment.noOfChildren,
                    childrenAges: amendment.childrenAges,
                    rooms: [
                        {
                            noOfAdults: 1,
                            noOfChildren: amendment.noOfChildren > 0 ? 1 : 0,
                            childrenAges:
                                amendment.noOfChildren > 0
                                    ? [amendment.childrenAges[0]]
                                    : [],
                        },
                    ],
                    isTourismFeeIncluded: amendment.isTourismFeeIncluded,
                    cancellationType: entry.cancellationType,
                },
            };

            const response = await axios.post(
                `/quotations/costing/purchase/hotel`,
                payload,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            if (response?.data?._id) {
                setSelectedAmendment((prev) =>
                    prev.map((item) => ({
                        ...item,
                        orderId:
                            item._id === entry._id &&
                            item.type === entry.type &&
                            response?.data?._id,
                    })),
                );
            }

            toast.success("Purchase entries created.");
        } catch (error) {
            console.error("Error fetching prices:", error);
            toast.error(error?.response?.data?.error);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePurchaseForExcursion = async (entry, vendorId, date) => {
        try {
            setIsLoading(true);

            if (
                (entry.type === "excursion-transfer" ||
                    !(
                        entry.bookingType === "ticket" &&
                        entry.excursionType === "ticket"
                    )) &&
                !vendorId
            )
                return toast.error("Please select a vendor");
            if (!date) return toast.error("Please select a date");

            if (!amendment) return toast.error("No confirmed amendment found");
            const payload = {
                _id: entry._id,
                date: date,
                excursionId: entry.excursionId,
                quotationId: quotation._id,
                excursionType: entry?.excursionType,
                amendmentId: amendment._id,
                resellerId: amendment?.reseller,
                value: entry.value,
                createdBy: quotation.createdBy,
                noOfAdults: amendment.noOfAdults,
                noOfChildren: amendment.noOfChildren,
                vehicleType: entry.vehicleType,
                adultPrice: entry.adultPrice,
                childPrice: entry.childPrice,
                adultCost: entry.adultCost,
                childCost: entry.childCost,
                vendorId:
                    entry.type === "excursion-transfer" ||
                    !(
                        entry.bookingType === "ticket" &&
                        entry.excursionType === "ticket"
                    )
                        ? vendorId
                        : undefined,
                transferType: entry?.transferType,
                isCustomPrice: entry?.isCustomPrice,
                pvtTransferCost: entry.pvtTransferCost,
                pvtTransferPrice: entry.pvtTransferPrice,
                orderId: entry?.linkedOrderId,
                type: entry.type,
            };

            const response = await axios.post(
                `/quotations/costing/purchase/excursion`,
                payload,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            if (response?.data?._id) {
                // enable linked transfer
                setSelectedAmendment((prev) =>
                    prev.map((item) =>
                        item.excursionId === entry?.excursionId &&
                        item.type === "excursion"
                            ? {
                                  ...item,
                                  orderId: response?.data?._id,
                              }
                            : item,
                    ),
                );
            }

            toast.success("Purchase entries created.");
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error fetching prices:", error);
            toast.error(error?.response?.data?.error);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePurchaseForExcursionTransfer = async (
        entry,
        vendorId,
        date,
    ) => {
        try {
            setIsLoading(true);

            if (
                (entry.type === "excursion-transfer" ||
                    !(
                        entry.bookingType === "ticket" &&
                        entry.excursionType === "ticket"
                    )) &&
                !vendorId
            )
                return toast.error("Please select a vendor");
            if (!date) return toast.error("Please select a date");

            if (!amendment) return toast.error("No confirmed amendment found");
            const payload = {
                _id: entry._id,
                date: date,
                excursionId: entry.excursionId,
                quotationId: quotation._id,
                excursionType: entry?.excursionType,
                amendmentId: amendment._id,
                resellerId: amendment?.reseller,
                value: entry.value,
                createdBy: quotation.createdBy,
                noOfAdults: amendment.noOfAdults,
                noOfChildren: amendment.noOfChildren,
                vehicleType: entry.vehicleType,
                adultPrice: entry.adultPrice,
                childPrice: entry.childPrice,
                adultCost: entry.adultCost,
                childCost: entry.childCost,
                vendorId: vendorId,
                transferType: entry?.transferType,
                isCustomPrice: entry?.isCustomPrice,
                pvtTransferCost: entry.pvtTransferCost,
                pvtTransferPrice: entry.pvtTransferPrice,
                orderId: entry?.linkedOrderId,
                type: entry.type,
            };

            const response = await axios.post(
                `/quotations/costing/purchase/excursion-transfer`,
                payload,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            if (response?.data?._id) {
                // enable linked transfer
                setSelectedAmendment((prev) =>
                    prev.map((item) =>
                        item.excursionId === entry?.excursionId &&
                        item.type === "excursion-transfer"
                            ? {
                                  ...item,
                                  canPurchase: true,
                                  orderId: response?.data?._id,
                              }
                            : item,
                    ),
                );
            }

            toast.success("Purchase entries created.");
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error fetching prices:", error);
            toast.error(error?.response?.data?.error);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePurchaseForMeal = async (entry, vendorId, date) => {
        try {
            setIsLoading(true);

            if (!vendorId) return toast.error("Please select a vendor");

            if (!date) return toast.error("Please select a date");

            if (!amendment) return toast.error("No confirmed amendment found");

            const payload = {
                _id: entry._id,
                date: date,
                mealId: entry.mealId,
                quotationId: quotation._id,
                amendmentId: amendment._id,
                resellerId: amendment?.reseller,
                createdBy: quotation.createdBy,
                noOfAdults: amendment.noOfAdults,
                noOfChildren: amendment.noOfChildren,
                adultPrice: entry.adultPrice,
                childPrice: entry.childPrice,
                adultCost: entry.adultCost,
                childCost: entry.childCost,
                vendorId,
                isCustomPrice: entry?.isCustomPrice,
                orderId: entry?.linkedOrderId,
                type: entry.type,
            };

            const response = await axios.post(
                `/quotations/costing/purchase/meal`,
                payload,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            if (response?.data?._id) {
                // enable linked transfer
                setSelectedAmendment((prev) =>
                    prev.map((item) =>
                        item.mealId === entry?.mealId && item.type === "meal"
                            ? {
                                  ...item,
                                  orderId: response?.data?._id,
                              }
                            : item,
                    ),
                );
            }

            toast.success("Purchase entries created.");
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error fetching prices:", error);
            toast.error(error?.response?.data?.error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <tr key={index} className="border-b border-tableBorderColor">
            <td className="p-3">{index + 1}</td>
            <td className="p-3 capitalize">
                {(entry?.fromDate && formatDate(entry?.fromDate)) || "N/A"}
            </td>
            <td className="p-3 capitalize">
                {(entry?.toDate && formatDate(entry?.toDate)) || "N/A"}
            </td>
            <td className="p-3 capitalize">{entry?.type}</td>
            {/* <td className="p-3 capitalize">
                {entry?.type}-({entry?.bookingType}-{entry?.excursionType}-
                {entry?.transferType})
            </td> */}
            <td className="p-3 capitalize">{entry.name}</td>
            <td className="p-3 capitalize">
                {" "}
                <button
                    className="h-auto bg-transparent text-[#333] text-lg"
                    onClick={() => setIsPurchaseEntriesModalOpen(true)}
                >
                    <AiFillEye />
                </button>
            </td>
            {/* <td className="p-3 capitalize">
                                                            {entry.adultTotal ||
                                                                "N/A"}
                                                        </td> */}
            <td className="p-3 capitalize">
                {(entry.type === "hotel" ||
                    entry.type === "excursion" ||
                    entry.type === "excursion-transfer" ||
                    entry.type === "meal") &&
                quotation.reseller ? (
                    isLoading ? (
                        <BtnLoader />
                    ) : (
                        <button
                            title={
                                disabled
                                    ? "Amendment not confirmed or approved"
                                    : !entry.canPurchase
                                      ? "Should perform excursion purchase for making transfer"
                                      : "Click for making purchase order"
                            }
                            disabled={disabled || !entry.canPurchase}
                            onClick={() => handlePurchase(entry)}
                            className="px-3 flex items-center gap-[10px] bg-orange-500"
                        >
                            + Purchase Entry
                        </button>
                    )
                ) : (
                    <></>
                )}
            </td>

            {isModalOpen && (
                <PurchaseDateModalAttraction
                    entry={entry}
                    handlePurchaseForExcursion={
                        entry.type === "excursion"
                            ? handlePurchaseForExcursion
                            : entry.type === "excursion-transfer"
                              ? handlePurchaseForExcursionTransfer
                              : handlePurchaseForMeal
                    }
                    setIsModalOpen={setIsModalOpen}
                    isLoading={isLoading}
                    disabled={disabled}
                />
            )}

            {isPurchaseEntriesModalOpen && (
                <PurshaseEntriesListModal
                    productId={
                        entry.type === "hotel"
                            ? entry?.hotelId
                            : entry.type === "meal"
                              ? entry?.mealId
                              : entry?.excursionId
                    }
                    productType={
                        entry.type === "excursion"
                            ? "qtn-attraction"
                            : entry.type === "excursion-transfer"
                              ? "qtn-attraction-transfer"
                              : entry.type === "meal"
                                ? "qtn-meal"
                                : "qtn-hotel"
                    }
                    itemId={entry?._id}
                    amendmentId={amendment?._id}
                    setIsPurchaseEntriesModalOpen={
                        setIsPurchaseEntriesModalOpen
                    }
                />
            )}
        </tr>
    );
};

function PurchaseDateModalAttraction({
    setIsModalOpen,
    entry,
    handlePurchaseForExcursion,
    isLoading,
    disabled,
}) {
    const [data, setData] = useState({
        vendorId: "",
        date: "",
    });

    const [error, setError] = useState("");
    const [vendors, setVendors] = useState([]);
    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => {
        setIsModalOpen(false);
    });

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchList = async () => {
        try {
            const response = await axios.get(`/vendor/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setVendors(response?.data?.vendors);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[900px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">
                        Create Inventory Purchase
                    </h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form
                        action=""
                        onSubmit={(e) => {
                            e.preventDefault();

                            handlePurchaseForExcursion(
                                entry,
                                data.vendorId,
                                data.date,
                            );
                        }}
                    >
                        <div className="grid grid-cols-3 items-end gap-5">
                            {(entry.type === "excursion-transfer" ||
                                entry.type === "meal" ||
                                !(
                                    entry.bookingType === "ticket" &&
                                    entry.excursionType === "ticket"
                                )) && (
                                <div className="">
                                    <label htmlFor="">Select Vendor</label>
                                    <SelectDropdown
                                        data={vendors || []}
                                        valueName={"_id"}
                                        displayName={"name"}
                                        placeholder={"Select Vendor"}
                                        selectedData={data?.vendorId}
                                        setSelectedData={(val) => {
                                            setData((prev) => {
                                                return {
                                                    ...prev,
                                                    ["vendorId"]: val,
                                                };
                                            });
                                        }}
                                    />
                                </div>
                            )}
                            <div className="">
                                <label htmlFor="">Date</label>
                                <input
                                    type="date"
                                    value={data.date || ""}
                                    name="date"
                                    onChange={handleChange}
                                    placeholder="Select Date"
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-40 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button
                                disabled={disabled || isLoading}
                                className="w-[160px]"
                            >
                                {isLoading ? <BtnLoader /> : "Add "}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
