import React, { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { FiDownload, FiMail } from "react-icons/fi";
import { BiEditAlt, BiShow } from "react-icons/bi";
import axios from "../../axios";
import { PageLoader } from "../../components";
import { config } from "../../constants";
import { GiConfirmed } from "react-icons/gi";
import QuotationConfirmModal from "../../features/Quotation/QuotationConfirmModal";
import { BiCheck } from "react-icons/bi";
import SingleHotelForm from "./Hotel/SingleHotelForm";
import { MdDelete } from "react-icons/md";
import { formatDate } from "../../utils";
import ExcursionActionForm from "./Excursion/Availability/ExcursionActionForm";
import {
    replaceMeal,
    replaceSelectedExcursions,
    setQuotationData,
} from "../../redux/slices/quotationSlice";
import { useDispatch } from "react-redux";
import MealActionForm from "./Meal/MealActionForm";

export default function SingleQuotationCostingDetailsPage() {
    const [quotation, setQuotation] = useState({});
    const [quotationAmendmentLogs, setQuotationAmendmentLogs] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isModal, setIsModal] = useState(false);
    const [selectedAmendment, setSelectedAmendment] = useState({});
    const [disabled, setDisabled] = useState(true);
    const [reloadQtnCostings, setReloadQtnCostings] = useState(0);

    const [transfers, setTransfers] = useState([]);

    const { quotationNumber } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const dispatch = useDispatch();

    const fetchQuotaionDetails = useCallback(async () => {
        try {
            setIsLoading(true);
            const { data } = await axios.get(
                `/quotations/costing/single/${quotationNumber}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            setQuotation(data);

            const amendment =
                (data?.amendmentscosting[0]?._id === data?.confirmedAmendment &&
                    data?.amendmentscosting[0]) ||
                {};

            setDisabled(!["approved", "confirmed"].includes(amendment?.status));

            setIsLoading(false);
            const response = await axios.get(
                `/quotations/costing/amendment/${data?.amendment}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            dispatch(setQuotationData(response.data));
        } catch (err) {
            console.log(err);
        }
    }, [jwtToken, quotationNumber, reloadQtnCostings]);

    const fetchQuotaionAmendmentLogs = useCallback(async () => {
        try {
            const { data } = await axios.get(
                `/quotations/amendment/logs/${quotationNumber}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            setQuotationAmendmentLogs(data);
        } catch (err) {
            console.log(err);
        }
    }, [jwtToken, quotationNumber, reloadQtnCostings]);

    useEffect(() => {
        fetchQuotaionDetails();
        fetchQuotaionAmendmentLogs();

        return () => {
            dispatch(setQuotationData({ amendment: {} }));
        };
    }, [fetchQuotaionDetails]);

    if (isLoading) {
        return <PageLoader />;
    }

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Quotation Costing Details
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
            <div className="flex items-start gap-[10px] justify-between p-12">
                <div>
                    <h1 className="font-[600] mb-3">Quotation Details</h1>
                    <table>
                        <tbody className="text-[15px]">
                            <tr>
                                <td className="pr-[12px] py-1">
                                    Quotation Number
                                </td>
                                <td className="px-[10px]">:</td>
                                <td className="px-[10px]">{quotationNumber}</td>
                            </tr>
                            <tr>
                                <td className="pr-[12px] py-1">Comments</td>
                                <td className="px-[10px]">:</td>
                                <td className="px-[10px]">
                                    {quotation?.comments}
                                </td>
                            </tr>
                            <tr>
                                <td className="pr-[12px] py-1">
                                    Employee Reference Number
                                </td>
                                <td className="px-[10px]">:</td>
                                <td className="px-[10px]">{quotation?.employee_reference_number}</td>
                            </tr>
                            {/* <tr>
                                <td className="pr-[12px] py-1">
                                    Total Amendments
                                </td>
                                <td className="px-[10px]">:</td>
                                <td className="px-[10px]">
                                    {quotation?.amendments?.length}
                                </td>
                            </tr> */}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-5">
                {quotation?.amendmentscosting.length === 1 &&
                    quotation?.amendmentscosting[0]?._id ===
                        quotation?.confirmedAmendment &&
                    quotation?.amendmentscosting?.map((amendment, index) => {
                        return (
                            <AmendmentTable
                                key={amendment._id}
                                amendment={amendment}
                                quotation={quotation}
                                index={index}
                                quotationNumber={quotationNumber}
                                setIsModal={setIsModal}
                                isModal={isModal}
                                setQuotation={setQuotation}
                                setSelectedAmendment={setSelectedAmendment}
                                setReloadQtnCostings={setReloadQtnCostings}
                                dispatch={dispatch}
                                disabled={disabled}
                            />
                        );
                    })}
            </div>
            {quotationAmendmentLogs?.length > 0 && (
                <div className="text-[15px] p-5">
                    <h5 className="text-gray-500 font-medium mb-3">Changes</h5>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 text-left text-sm">
                            <thead className="bg-gray-100 text-gray-600">
                                <tr>
                                    <th className="px-4 py-2 border">
                                        Version
                                    </th>
                                    <th className="px-4 py-2 border">
                                        Details
                                    </th>
                                    <th className="px-4 py-2 border">Reason</th>
                                </tr>
                            </thead>

                            <tbody>
                                {quotationAmendmentLogs.map((log, idx) => (
                                    <tr key={idx} className="border-t">
                                        <td className="px-4 py-2 border font-semibold whitespace-nowrap">
                                            V
                                            {log?.curr_conf_amendment_id
                                                ?.amendmentNumber - 1}{" "}
                                            - V
                                            {
                                                log?.curr_conf_amendment_id
                                                    ?.amendmentNumber
                                            }
                                        </td>

                                        <td className="px-4 py-2 border">
                                            {log?.changes_comments}
                                        </td>

                                        <td className="px-4 py-2 border">
                                            {log?.reason_for_change}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            {/* {isModal && (
                <QuotationConfirmModal
                    key={selectedAmendment._id}
                    amendment={selectedAmendment}
                    setQuotation={setQuotation}
                    setIsModal={setIsModal}
                />
            )} */}
        </div>
    );
}

const AmendmentTable = ({
    amendment,
    quotation,
    quotationNumber,
    index,
    setIsModal,
    isModal,
    setQuotation,
    setSelectedAmendment,
    setReloadQtnCostings,
    dispatch,
    disabled,
}) => {
    const [hotelQt, setHotelQt] = useState(amendment?.hotelQuotation || {});
    const [action, setAction] = useState({
        hotel: "",
        excursion: "",
        meal: "",
    });

    const isConfirmed =
        quotation.confirmedAmendment == amendment._id &&
        (quotation.status == "confirmed" || quotation.status == "approved");

    return (
        <div className="border border-dashed bg-[#f6f6f6] p-5">
            <div className="flex justify-between">
                <h3 className="font-[600] text-blue-500 text-base">
                    Amendment {amendment?.amendmentNumber}
                    <span className="ml-5 text-green-500">
                        ({new Date(amendment?.createdAt).toLocaleDateString()})
                    </span>
                    {amendment.status === "confirmed" ? (
                        <span className="ml-5 text-green-500">
                            {amendment.status}
                        </span>
                    ) : amendment.status === "pending-approval" &&
                      amendment.status !== "conf-revoked" ? (
                        <span className="ml-5 text-yellow-500">
                            {amendment.status}
                        </span>
                    ) : amendment.status === "conf-revoked" ? (
                        <span className="ml-5 text-orange-500">
                            {amendment.status}
                        </span>
                    ) : amendment.status === "approved" ? (
                        <span className="ml-5 text-green-500">
                            {amendment.status}
                        </span>
                    ) : amendment.status === "approval-rejected" ? (
                        <span className="ml-5 text-red-500">
                            {amendment.status}
                        </span>
                    ) : amendment.status === "not-confirmed" ? (
                        <span className="ml-5 text-orange-500">
                            {amendment.status}
                        </span>
                    ) : (
                        ""
                    )}
                </h3>
                <div className="flex items-center gap-3">
                    {/* {index === 0 ? (
                        amendment.status !== "confirmed" &&
                        amendment.status !== "pending-approval" &&
                        amendment.status !== "conf-revoked" &&
                        amendment.status !== "approved" &&
                        amendment.status !== "approval-rejected" &&
                        amendment.status === "created" ? (
                            <button
                                className="px-3 flex items-center gap-[10px]"
                                onClick={() => {
                                    setIsModal(true);
                                    setSelectedAmendment(amendment);
                                }}
                            >
                                <GiConfirmed /> Confirm Quotation
                            </button>
                        ) : (
                            ""
                        )
                    ) : (
                        ""
                    )} */}

                    {/* <Link to={`email/${amendment?._id}`}>
                        <button className="px-3 flex items-center gap-[10px]">
                            <FiMail /> View Email
                        </button>
                    </Link> */}
                    {/* <a href={config.SERVER_URL + amendment?.pdf} target="blank">
                        <button className="px-3 flex items-center gap-[10px]">
                            <FiDownload /> Download Pdf
                        </button>
                    </a> */}
                    <a href={config.SERVER_URL + amendment?.sheet} download>
                        <button
                            title={
                                disabled
                                    ? "Amendment not confirmed or approved"
                                    : "Click downloading sheet"
                            }
                            disabled={disabled}
                            className="flex items-center gap-[10px] px-3"
                        >
                            <FiDownload />
                            Download Sheet
                        </button>
                    </a>
                    {/* <Link to={`/quotations/amendment/single/${amendment?._id}`}>
                        <button className="px-3 flex items-center gap-[10px] text-white">
                            <BiShow /> View
                        </button>
                    </Link> */}
                    {/* <Link
                        to={`/quotations/${quotationNumber}/edit/${amendment?._id}`}
                    >
                        <button className="px-3 flex items-center gap-[10px]">
                            Edit
                        </button>
                    </Link>  */}

                    {(amendment.status === "confirmed" ||
                        amendment.status === "approved") &&
                        quotation.reseller && (
                            <Link
                                to={disabled ? "#" : "purchase/add"}
                                onClick={(e) => {
                                    if (disabled) e.preventDefault();
                                }}
                                title={
                                    disabled
                                        ? "Amendment not confirmed or approved"
                                        : "Navigate to purchase order page"
                                }
                                className={
                                    disabled
                                        ? "cursor-not-allowed opacity-50"
                                        : ""
                                }
                            >
                                <button
                                    title={
                                        disabled
                                            ? "Amendment not confirmed or approved"
                                            : "Navigate to purchase order page"
                                    }
                                    disabled={disabled}
                                    className="px-3 flex items-center gap-[10px] bg-orange-500 disabled:opacity-50"
                                >
                                    + Purchase
                                </button>
                            </Link>
                        )}
                </div>
            </div>
            <div className="mt-3">
                <table>
                    <tbody className="text-[15px]">
                        <tr>
                            <td className="pr-[12px] py-1">No Of Adults</td>
                            <td className="px-[10px]">:</td>
                            <td className="px-[10px]">
                                {amendment?.noOfAdults || 0}
                            </td>
                        </tr>
                        <tr>
                            <td className="pr-[12px] py-1">No Of Children</td>
                            <td className="px-[10px]">:</td>
                            <td className="px-[10px]">
                                {amendment?.noOfChildren || 0}
                            </td>
                        </tr>
                        <tr>
                            <td className="pr-[12px] py-1">Package</td>
                            <td className="px-[10px]">:</td>
                            <td className="px-[10px]">
                                {amendment?.noOfNights}N /{" "}
                                {amendment?.noOfNights + 1}D
                            </td>
                        </tr>
                        <tr>
                            <td className="pr-[12px] py-1">Check In</td>
                            <td className="px-[10px]">:</td>
                            <td className="px-[10px]">
                                {amendment?.checkOutDate &&
                                    new Date(
                                        amendment?.checkInDate,
                                    ).toDateString()}
                            </td>
                        </tr>
                        <tr>
                            <td className="pr-[12px] py-1">Check Out</td>
                            <td className="px-[10px]">:</td>
                            <td className="px-[10px]">
                                {amendment?.checkOutDate &&
                                    new Date(
                                        amendment?.checkOutDate,
                                    ).toDateString()}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="text-[15px] mt-4">
                <h4 className="font-medium text-gray-500 mb-1">Airports</h4>
                <table className="">
                    <tbody>
                        {amendment.arrivalAirport && (
                            <tr>
                                <td className="pr-[12px] py-1">
                                    Airports From
                                </td>
                                <td className="px-[12px]">:</td>
                                <td className="px-[12px]">
                                    {amendment?.arrivalAirportName} -{" "}
                                    {amendment.arrivalTerminalCode}
                                </td>
                            </tr>
                        )}

                        {amendment.departureAirport && (
                            <tr>
                                <td className="pr-[12px] py-1">Airports To</td>
                                <td className="px-[12px]">:</td>
                                <td className="px-[12px]">
                                    {amendment?.departureAirportName} - {""}{" "}
                                    {amendment.departureTerminalCode}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {hotelQt ? (
                !hotelQt.isAlreadyBooked ? (
                    <div>
                        {hotelQt?.stays?.map((stay, index) => {
                            return (
                                <div key={index} className="mt-6">
                                    <div className="flex gap-2 items-center mb-2 ">
                                        <h2 className="cust-border font-[600]">
                                            Stay Option {index + 1}
                                        </h2>
                                        {stay.selected && isConfirmed && (
                                            <>
                                                <div className="flex items-center gap-2">
                                                    <p>(Confirmed)</p>
                                                    <div className="text-green-500 text-xl flex items-center">
                                                        <BiCheck />{" "}
                                                    </div>
                                                </div>

                                                <button
                                                    title={
                                                        disabled
                                                            ? "Amendment not confirmed or approved"
                                                            : "Add hotel"
                                                    }
                                                    disabled={
                                                        disabled ||
                                                        formatDate(
                                                            new Date(
                                                                stay?.hotels[
                                                                    stay?.hotels
                                                                        ?.length -
                                                                        1
                                                                ]?.checkOutDate,
                                                            ),
                                                        ) ===
                                                            formatDate(
                                                                new Date(
                                                                    amendment?.checkOutDate,
                                                                ),
                                                            )
                                                    }
                                                    onClick={() =>
                                                        setAction((prev) => ({
                                                            ...prev,
                                                            hotel: "add",
                                                        }))
                                                    }
                                                    className="flex items-center gap-[10px] px-3 bg-transparent text-blue-500"
                                                >
                                                    + Add Hotel
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    <table className="w-full text-left">
                                        <thead>
                                            <tr>
                                                <th className="font-[500] text-[15px] border px-[10px] py-[10px]">
                                                    Action
                                                </th>
                                                <th className="font-[500] text-[15px] border px-[10px] py-[10px]">
                                                    Checkin Date
                                                </th>
                                                <th className="font-[500] text-[15px] border px-[10px] py-[10px]">
                                                    Checkout Date
                                                </th>

                                                <th className="font-medium text-[15px] border px-[10px]">
                                                    Name of Hotel
                                                </th>
                                                <th className="font-medium text-[15px] border px-[10px]">
                                                    Location
                                                </th>
                                                {amendment?.hotelQuotation
                                                    ?.stays?.length > 0 &&
                                                    amendment?.hotelQuotation?.stays[
                                                        index
                                                    ]?.roomOccupancyList?.map(
                                                        (
                                                            roomOccupancy,
                                                            index,
                                                        ) => {
                                                            return (
                                                                (roomOccupancy?.priceWithTransfer ===
                                                                    0 ||
                                                                    roomOccupancy?.priceWithTransfer >
                                                                        0) && (
                                                                    <th
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="font-medium text-[15px] border px-[10px]"
                                                                    >
                                                                        {
                                                                            roomOccupancy?.occupancyShortName
                                                                        }
                                                                    </th>
                                                                )
                                                            );
                                                        },
                                                    )}
                                            </tr>
                                        </thead>
                                        <tbody className="text-[15px]">
                                            {stay?.hotels?.map(
                                                (item, multiHotelIndex) => (
                                                    <HotelQuotationEntry
                                                        key={multiHotelIndex}
                                                        item={item}
                                                        amendment={amendment}
                                                        multiHotelIndex={
                                                            multiHotelIndex
                                                        }
                                                        stay={stay}
                                                        quotationId={
                                                            quotation?._id
                                                        }
                                                        index={index}
                                                        hotelQt={hotelQt}
                                                        setHotelQt={setHotelQt}
                                                        setReloadQtnCostings={
                                                            setReloadQtnCostings
                                                        }
                                                        disabled={disabled}
                                                    />
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                    {action.hotel && (
                                        <SingleHotelForm
                                            stay={stay}
                                            stayIndex={index}
                                            checkOutDate={
                                                amendment?.checkOutDate
                                            }
                                            item={null}
                                            hotelQt={hotelQt}
                                            hotelIndex={0}
                                            setHotelQt={setHotelQt}
                                            checkInDate={amendment?.checkInDate}
                                            noOfAdults={amendment?.noOfAdults}
                                            noOfChildren={
                                                amendment?.noOfChildren
                                            }
                                            childrenAges={
                                                amendment?.childrenAges
                                            }
                                            isTourismFeeIncluded={
                                                amendment?.isTourismFeeIncluded
                                            }
                                            setParentModalClose={() => {
                                                setHotelQt(
                                                    amendment?.hotelQuotation,
                                                );
                                                setAction((prev) => ({
                                                    ...prev,
                                                    hotel: "",
                                                }));
                                            }}
                                            amendmentId={amendment?._id}
                                            quotationId={quotation._id}
                                            setAction={setAction}
                                            action={action.hotel}
                                            setQuotation={setQuotation}
                                            setReloadQtnCostings={
                                                setReloadQtnCostings
                                            }
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <>
                        {" "}
                        <div className="mt-5 text-[15px]">
                            {amendment?.noOfAdults && (
                                <div>
                                    Per person Adult price:{" "}
                                    {Math.ceil(amendment?.perPersonAdultPrice)}{" "}
                                    {amendment?.quotationCurrency}
                                </div>
                            )}
                            {amendment?.noOfChildren ? (
                                <div className="mt-1">
                                    Per person Child price:{" "}
                                    {Math.ceil(amendment?.perPersonChildPrice)}{" "}
                                    {amendment?.quotationCurrency}
                                </div>
                            ) : (
                                ""
                            )}
                        </div>
                    </>
                )
            ) : (
                <div className="mt-5 text-[15px]">
                    {amendment?.noOfAdults && (
                        <div>
                            Per person Adult price:{" "}
                            {Math.ceil(amendment?.perPersonAdultPrice)}{" "}
                            {amendment?.quotationCurrency}
                        </div>
                    )}
                    {amendment?.noOfChildren ? (
                        <div className="mt-1">
                            Per person Child price:{" "}
                            {Math.ceil(amendment?.perPersonChildPrice)}{" "}
                            {amendment?.quotationCurrency}
                        </div>
                    ) : (
                        ""
                    )}
                </div>
            )}

            {amendment?.excursionQuotation && (
                <div className="text-[15px] mt-7">
                    <div className="flex items-center gap-2">
                        <h5 className="text-gray-500 font-medium mb-1">
                            Excursion Quotaion
                        </h5>
                        <button
                            title={
                                disabled
                                    ? "Amendment not confirmed or approved"
                                    : "Add excursion"
                            }
                            disabled={disabled}
                            onClick={() =>
                                setAction((prev) => ({
                                    ...prev,
                                    excursion: "add",
                                }))
                            }
                            className="flex items-center gap-[10px] px-3 bg-transparent text-blue-500"
                        >
                            + Add Excursion
                        </button>
                    </div>
                    <ul className="text-[15px] list-disc ml-[16px]">
                        {amendment?.excursionQuotation?.excursions?.map(
                            (excursion, index) => (
                                <ExcursionQuotationEntry
                                    excursion={excursion}
                                    excursions={
                                        amendment?.excursionQuotation
                                            ?.excursions
                                    }
                                    key={index}
                                    setReloadQtnCostings={setReloadQtnCostings}
                                    excursionQtId={
                                        amendment?.excursionQuotation?._id
                                    }
                                    quotationId={quotation?._id}
                                    amendmentId={amendment?._id}
                                    disabled={disabled}
                                />
                            ),
                        )}
                    </ul>
                    {action.excursion && (
                        <ExcursionActionForm
                            action={action.excursion}
                            setAction={setAction}
                            setReloadQtnCostings={setReloadQtnCostings}
                            excursionQtId={amendment?.excursionQuotation?._id}
                            quotationId={quotation?._id}
                            amendmentId={amendment?._id}
                            closeParentModal={() => {
                                setAction((prev) => ({
                                    ...prev,
                                    excursion: "",
                                }));
                                dispatch(
                                    replaceSelectedExcursions(
                                        amendment?.excursionQuotation?.excursions.map(
                                            (exc) => ({
                                                ...exc,
                                                priceLoaded: true,
                                            }),
                                        ),
                                    ),
                                );
                            }}
                        />
                    )}
                </div>
            )}
            {amendment?.mealQuotation && (
                <div className="text-[15px] mt-7">
                    <div className="flex items-center gap-2">
                        <h5 className="text-gray-500 font-medium mb-1">
                            Meal Quotation
                        </h5>
                        <button
                            title={
                                disabled
                                    ? "Amendment not confirmed or approved"
                                    : "Add meal"
                            }
                            disabled={disabled}
                            onClick={() =>
                                setAction((prev) => ({ ...prev, meal: "add" }))
                            }
                            className="flex items-center gap-[10px] px-3 bg-transparent text-blue-500"
                        >
                            + Add Meal
                        </button>
                    </div>
                    <ul className="text-[15px] list-disc ml-[16px]">
                        {amendment?.mealQuotation?.meals?.map((meal, index) => (
                            <MealQuotationEntry
                                key={index}
                                meal={meal}
                                meals={amendment?.mealQuotation?.meals}
                                mealQtId={amendment?.mealQuotation?._id}
                                quotationId={quotation?._id}
                                amendmentId={amendment?._id}
                                setReloadQtnCostings={setReloadQtnCostings}
                                quotationCurrency={amendment?.quotationCurrency}
                                disabled={disabled}
                            />
                        ))}
                    </ul>
                    {action.meal === "add" && (
                        <MealActionForm
                            action={action.meal}
                            setAction={setAction}
                            setReloadQtnCostings={setReloadQtnCostings}
                            mealQtId={amendment?.mealQuotation?._id}
                            quotationId={quotation?._id}
                            amendmentId={amendment?._id}
                            closeParentModal={() =>
                                setAction((prev) => ({ ...prev, meal: "" }))
                            }
                        />
                    )}
                </div>
            )}
            {amendment?.guideQuotation && (
                <div className="text-[15px] mt-7">
                    <h5 className="text-gray-500 font-medium mb-1">
                        Guide Quotaion
                    </h5>
                    <ul className="text-[15px] list-disc ml-[16px]">
                        {amendment?.guideQuotation?.guides?.map(
                            (guide, index) => {
                                return (
                                    <li key={index} className="mb-1">
                                        {guide?.name} -{" "}
                                        <span className="capitalize">
                                            Duration( {guide?.duration} hr x{" "}
                                            {guide?.count})
                                        </span>
                                    </li>
                                );
                            },
                        )}
                    </ul>
                </div>
            )}
            {amendment?.excSupplementQuotation && (
                <div>
                    <h5 className="text-gray-500 font-medium mb-1 mt-7">
                        Optional Tours Cost
                    </h5>

                    <ul className="text-[15px] list-disc ml-[16px]">
                        {amendment?.excSupplementQuotation?.excursions?.map(
                            (excursion, index) => {
                                return (
                                    <li
                                        key={index}
                                        style={{ marginBottom: "2px" }}
                                        className="cust-border"
                                    >
                                        {excursion?.excursionName} -{" "}
                                        <span className="capitalize">
                                            {excursion?.excursionType.toLowerCase() ===
                                            "ticket"
                                                ? excursion?.value.toLowerCase() ===
                                                  "ticket"
                                                    ? "Only Ticket"
                                                    : excursion?.value.toLowerCase() ===
                                                        "shared"
                                                      ? "Tickets With SIC Transfer"
                                                      : excursion?.value.toLowerCase() ===
                                                          "private"
                                                        ? "Tickets With PVT Transfer"
                                                        : ""
                                                : excursion?.excursionType.toLowerCase() ===
                                                    "transfer"
                                                  ? excursion?.value.toLowerCase() ===
                                                    "private"
                                                      ? "Only Transfer (Private)"
                                                      : excursion?.value.toLowerCase() ===
                                                          "shared"
                                                        ? "Only Transfer (SIC)"
                                                        : ""
                                                  : ""}
                                        </span>
                                        <span>
                                            {" "}
                                            - (Adult -{" "}
                                            {amendment?.quotationCurrency ===
                                            "AED"
                                                ? excursion?.adultPrice
                                                : (
                                                      excursion?.adultPrice /
                                                      3.65
                                                  )?.toFixed(0)}{" "}
                                            {amendment?.quotationCurrency},
                                            Child -{" "}
                                            {amendment?.quotationCurrency ===
                                            "AED"
                                                ? excursion?.childPrice
                                                : (
                                                      excursion?.childPrice /
                                                      3.65
                                                  )?.toFixed(0)}{" "}
                                            {amendment?.quotationCurrency})
                                        </span>
                                    </li>
                                );
                            },
                        )}
                    </ul>
                </div>
            )}

            {amendment?.transferQuotation &&
                amendment?.hotelQuotation &&
                amendment?.transferQuotation?.stayTransfers &&
                amendment?.transferQuotation?.stayTransfers[0].transfers &&
                amendment?.transferQuotation?.stayTransfers[0].transfers[0] && (
                    <div className="mt-7 text-[15px]">
                        <h5 className="text-gray-500 font-medium mb-1">
                            Transfers
                        </h5>
                        <ul className="text-[15px] list-disc ml-[16px]">
                            {amendment?.transferQuotation?.stayTransfers?.map(
                                (stayTransfer, index) => {
                                    return (
                                        <li
                                            key={index}
                                            style={{ marginBottom: "2px" }}
                                            className="cust-border"
                                        >
                                            Stay {stayTransfer?.stayNo}{" "}
                                            {stayTransfer?.transfers &&
                                            stayTransfer?.transfers?.length > 0
                                                ? stayTransfer?.transfers?.map(
                                                      (transfer, index) => {
                                                          return (
                                                              <div
                                                                  key={index}
                                                                  className="capitalize"
                                                              >
                                                                  {transfer?.transferType ===
                                                                  "city-city"
                                                                      ? `${transfer.transferFromHubName} (${transfer.transferFromName}) - ${transfer.transferToHubName} (${transfer.transferToName})`
                                                                      : transfer?.transferType ===
                                                                          "airport-city"
                                                                        ? `${transfer.transferFromHubName} (airport) - ${transfer.transferToHubName} (${transfer.transferToName})`
                                                                        : `${transfer.transferFromHubName} (${transfer.transferFromName}) - ${transfer.transferToHubName} (airport)`}
                                                              </div>
                                                          );
                                                      },
                                                  )
                                                : "N/A"}
                                        </li>
                                    );
                                },
                            )}
                        </ul>
                    </div>
                )}

            {amendment?.visa && (
                <div className="mt-7 text-[15px]">
                    <h5 className="text-gray-500 font-medium mb-1">Visa</h5>
                    <span className="">{amendment?.visa?.name} </span>
                </div>
            )}

            {amendment?.specialInstructions && (
                <div className="mt-7 text-[15px]">
                    <h5 className="text-gray-500 font-medium mb-1">
                        Special Instructions
                    </h5>
                    <span className="">{amendment?.specialInstructions} </span>
                </div>
            )}

            {amendment?.comments && (
                <div className="mt-7 text-[15px]">
                    <h5 className="text-gray-500 font-medium mb-1">Comments</h5>
                    <span className="">{amendment?.comments} </span>
                </div>
            )}
        </div>
    );
};

const HotelQuotationEntry = ({
    multiHotelIndex,
    amendment,
    item,
    stay,
    hotelQt,
    setHotelQt,
    index,
    quotationId,
    setReloadQtnCostings,
    disabled,
}) => {
    const [action, setAction] = useState({ hotel: "" });

    return (
        <tr key={multiHotelIndex} className="">
            <td className="border px-[10px] py-[5px] w-[150px]">
                <button
                    title={
                        disabled
                            ? "Amendment not confirmed or approved"
                            : "Edit hotel"
                    }
                    disabled={disabled || !stay.selected}
                    onClick={() => setAction({ hotel: "update" })}
                    className="h-auto bg-transparent text-green-500 text-xl pr-3"
                >
                    <BiEditAlt />
                </button>
                <button
                    title={
                        disabled
                            ? "Amendment not confirmed or approved"
                            : "Remove hotel"
                    }
                    disabled={disabled || !stay.selected}
                    onClick={() => setAction({ hotel: "remove" })}
                    className="h-auto bg-transparent text-red-500 text-xl"
                >
                    <MdDelete />
                </button>
            </td>
            <td className="border px-[10px] py-[5px] w-[150px]">
                {item?.checkInDate
                    ? new Date(item?.checkInDate).toDateString()
                    : "N/A"}
            </td>
            <td className="border px-[10px] py-[5px] w-[150px]">
                {item?.checkOutDate
                    ? new Date(item?.checkOutDate).toDateString()
                    : "N/A"}
            </td>
            <td className="border px-[10px] w-[250px]">
                ({item?.starCategory ? item?.starCategory : "N/A"} * ){" "}
                {item?.hotelName || "N/A"} <br />
                {item?.roomOccupancyName && (
                    <>
                        <span className="">* {item?.roomOccupancyName}</span>
                        <br />
                    </>
                )}
                {/* <span className="block mt-1">
                                                                        *{" "}
                                                                        {item.isBreakfastIncluded
                                                                            ? "Breakfast Included"
                                                                            : "Room Only"}
                                                                    </span> */}
                {/* <span className="block mt-1">
                                                                        *{" "}
                                                                        {item?.isRefundable
                                                                            ? "Refundable"
                                                                            : "Non Refundable"}
                                                                    </span> */}
                <span className="block mt-1 capitalize">
                    {item?.roomTypeName} - {item?.boardTypeCode}-{" "}
                    {item?.cancellationType}
                </span>
            </td>
            <td
                className="border px-[10px] 
                                                                    w-[200px]"
            >
                <div className="flex items-center gap-2">
                    <span className="block mt-1">
                        {item?.area}, {item?.city},{" "}
                        {item?.country === "united arab emirates"
                            ? "UAE"
                            : item?.country}
                    </span>{" "}
                </div>
            </td>
            {multiHotelIndex < 1 &&
                stay?.roomOccupancyList?.map((roomOccupancy, index) => {
                    return (
                        (roomOccupancy?.priceWithTransfer === 0 ||
                            roomOccupancy?.priceWithTransfer > 0) && (
                            <td
                                rowSpan={
                                    stay?.hotels?.length > 0
                                        ? stay?.hotels?.length
                                        : 0
                                }
                                key={index}
                                className="border px-[10px]"
                            >
                                {roomOccupancy?.priceWithTransfer === 0 ||
                                roomOccupancy?.priceWithTransfer > 0
                                    ? Math.ceil(
                                          Number(
                                              roomOccupancy?.priceWithTransfer ||
                                                  0,
                                          ),
                                      ) +
                                      " " +
                                      amendment?.quotationCurrency
                                    : "N/A"}
                            </td>
                        )
                    );
                })}

            {action.hotel && (
                <SingleHotelForm
                    stay={stay}
                    stayIndex={index}
                    hotelIndex={multiHotelIndex}
                    checkOutDate={amendment?.checkOutDate}
                    item={item}
                    hotelQt={hotelQt}
                    setHotelQt={setHotelQt}
                    checkInDate={amendment?.checkInDate}
                    noOfAdults={amendment?.noOfAdults}
                    noOfChildren={amendment?.noOfChildren}
                    childrenAges={amendment?.childrenAges}
                    isTourismFeeIncluded={amendment?.isTourismFeeIncluded}
                    setParentModalClose={() => {
                        setHotelQt(amendment?.hotelQuotation);
                        setAction({ hotel: "" });
                    }}
                    amendmentId={amendment?._id}
                    quotationId={quotationId}
                    setAction={setAction}
                    action={action.hotel}
                    setReloadQtnCostings={setReloadQtnCostings}
                />
            )}
        </tr>
    );
};

const ExcursionQuotationEntry = ({
    excursion,
    excursions,
    setReloadQtnCostings,
    excursionQtId,
    quotationId,
    amendmentId,
    disabled,
}) => {
    const [action, setAction] = useState({ excursion: "" });
    const dispatch = useDispatch();

    return (
        <li className="mb-1">
            {excursion?.excursionName} -{" "}
            <span className="capitalize">
                {excursion?.excursionType.toLowerCase() === "ticket"
                    ? excursion?.transferType.toLowerCase() === "without"
                        ? "Only Ticket"
                        : excursion?.transferType.toLowerCase() === "shared"
                          ? "Tickets With SIC Transfer"
                          : excursion?.transferType.toLowerCase() === "private"
                            ? "Tickets With PVT Transfer"
                            : ""
                    : excursion?.excursionType.toLowerCase() === "transfer"
                      ? excursion?.transferType.toLowerCase() === "private"
                          ? "Only Transfer (Private)"
                          : excursion?.transferType.toLowerCase() === "shared"
                            ? "Only Transfer (SIC)"
                            : ""
                      : ""}
            </span>
            <span>
                {" "}
                <button
                    title={
                        disabled
                            ? "Amendment not confirmed or approved"
                            : "Edit excursion"
                    }
                    disabled={disabled}
                    onClick={() => setAction({ excursion: "update" })}
                    className="h-auto bg-transparent text-green-500 text-xl pr-3"
                >
                    <BiEditAlt />
                </button>
                <button
                    title={
                        disabled
                            ? "Amendment not confirmed or approved"
                            : "Remove excursion"
                    }
                    disabled={disabled}
                    onClick={() => setAction({ excursion: "remove" })}
                    className="h-auto bg-transparent text-red-500 text-xl"
                >
                    <MdDelete />
                </button>
            </span>
            {action.excursion && (
                <ExcursionActionForm
                    action={action.excursion}
                    closeParentModal={() => {
                        setAction({ excursion: "" });
                        dispatch(
                            replaceSelectedExcursions(
                                excursions.map((exc) => ({
                                    ...exc,
                                    priceLoaded: true,
                                })),
                            ),
                        );
                    }}
                    currentExcursion={excursion}
                    setAction={setAction}
                    setReloadQtnCostings={setReloadQtnCostings}
                    excursionQtId={excursionQtId}
                    quotationId={quotationId}
                    amendmentId={amendmentId}
                />
            )}
        </li>
    );
};

const MealQuotationEntry = ({
    meal,
    meals,
    mealQtId,
    quotationId,
    amendmentId,
    setReloadQtnCostings,
    quotationCurrency,
    disabled,
}) => {
    const [action, setAction] = useState({ meal: "" });
    const dispatch = useDispatch();

    return (
        <li className="mb-1">
            {meal?.mealName} -{" "}
            <span>
                Count: {meal?.count} &nbsp;|&nbsp; Adult:{" "}
                {quotationCurrency === "AED"
                    ? Number(meal?.adultPrice).toFixed(0)
                    : (meal?.adultPrice / 3.65).toFixed(0)}{" "}
                {quotationCurrency} &nbsp;|&nbsp; Child:{" "}
                {quotationCurrency === "AED"
                    ? Number(meal?.childPrice).toFixed(0)
                    : (meal?.childPrice / 3.65).toFixed(0)}{" "}
                {quotationCurrency}
            </span>
            <span>
                <button
                    title={
                        disabled
                            ? "Amendment not confirmed or approved"
                            : "Edit meal"
                    }
                    disabled={disabled}
                    onClick={() => setAction({ meal: "update" })}
                    className="h-auto bg-transparent text-green-500 text-xl pr-3 ml-2"
                >
                    <BiEditAlt />
                </button>
                <button
                    title={
                        disabled
                            ? "Amendment not confirmed or approved"
                            : "Remove meal"
                    }
                    disabled={disabled}
                    onClick={() => setAction({ meal: "remove" })}
                    className="h-auto bg-transparent text-red-500 text-xl"
                >
                    <MdDelete />
                </button>
            </span>
            {action.meal && (
                <MealActionForm
                    action={action.meal}
                    currentMeal={meal}
                    mealQtId={mealQtId}
                    quotationId={quotationId}
                    amendmentId={amendmentId}
                    setReloadQtnCostings={setReloadQtnCostings}
                    setAction={setAction}
                    existingMeals={meals}
                    closeParentModal={() => {
                        setAction({ meal: "" });
                        dispatch(
                            replaceMeal(
                                meals.map((m) => ({
                                    ...m,
                                    priceLoaded: true,
                                })),
                            ),
                        );
                    }}
                />
            )}
        </li>
    );
};
