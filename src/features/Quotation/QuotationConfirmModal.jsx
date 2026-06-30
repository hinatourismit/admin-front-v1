import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";

import axios from "../../axios";
import { useHandleClickOutside } from "../../hooks";
import { BtnLoader } from "../../components";
import { useNavigate, useParams } from "react-router-dom";

export default function QuotationConfirmModal({
    amendment,
    quotation, 
    setQuotation,
    edit,
    setIsModal,
    isConfirmedQuotation,
}) {
    const [data, setData] = useState({
        comments: quotation?.comments || "",
        selectedStay: 0,
        employee_reference_number: quotation?.employee_reference_number || "",
    });

    const [occupancyCountArray, setOccupancyCountArray] = useState(
        amendment?.hotelQuotation?.stays.map(() => []),
    );

    const [comments, setComments] = useState({
        reason_for_change: "",
        changes_comments: "",
    });

    const updateStayRows = (stayIndex, newRows) => {
        const updated = [...occupancyCountArray];
        updated[stayIndex] = newRows;
        setOccupancyCountArray(updated);
    };

    const handleCommentsChanges = (e) => {
        const { name, value } = e.target;
        setComments({
            ...comments,
            [name]: value,
        });
    };

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => setIsModal(false));
    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleCheckChange = (e, id) => {
        console.log("call", e.target.checked);
        setData((prev) => {
            return { ...prev, [e.target.name]: id };
        });
    };
    const { quotationNumber } = useParams();
    const navigate = useNavigate();

    const validations = () => {
        let error = "";

        if (occupancyCountArray && !amendment.isAlreadyBooked) {
            const occupancyRoomCount =
                occupancyCountArray[data.selectedStay] || [];

            if (occupancyRoomCount.length < 1) {
                return "Please select the room occupancy";
            }

            occupancyRoomCount.forEach((occ) => {
                if (occ.room_count < 1) {
                    error =
                        "Please select at least one room for each occupancy";
                }
                if (occ.room_count && occ.occupancy === "") {
                    error = "Please select the occupancy name";
                }
            });
        }
        return error;
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setError("");

            const error = validations(data.selectedStay);

            if (error) {
                setError(error);
                return;
            }

            setIsLoading(true);
            if (edit) {
                const response = await axios.patch(
                    `/quotations/confirm/${amendment._id}`,
                    {
                        comments: data.comments,
                        selectedStay: data.selectedStay,
                        changes_comments: comments.changes_comments,
                        reason_for_change: comments.reason_for_change,
                        occupancyRoomCount:
                            occupancyCountArray?.[data.selectedStay] || [],
                        employee_reference_number:
                            data.employee_reference_number,
                    },
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    },
                );
                navigate(`/quotations/${quotationNumber}`);
            } else {
                const response = await axios.patch(
                    `/quotations/confirm/${amendment._id}`,
                    {
                        comments: data.comments,
                        selectedStay: data?.selectedStay,
                        changes_comments: comments.changes_comments,
                        reason_for_change: comments.reason_for_change,
                        occupancyRoomCount:
                            occupancyCountArray?.[data.selectedStay] || [],
                        employee_reference_number:
                            data.employee_reference_number,
                    },
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    },
                );

                if (data.selectedStay !== null) {
                    setQuotation((prev) => {
                        return {
                            ...prev,
                            confirmedAmendment: amendment?._id,
                            status: "confirmed",
                            employee_reference_number: data.employee_reference_number,
                            amendments: prev?.amendments?.map((amen) => {
                                return {
                                    ...amen,
                                    status: "confirmed",
                                    hotelQuotation: {
                                        ...amen.hotelQuotation,
                                        stays: amen?.hotelQuotation?.stays?.map(
                                            (stays, ind) => {
                                                if (ind == data?.selectedStay) {
                                                    return {
                                                        ...stays,
                                                        selected: true,
                                                    };
                                                } else {
                                                    return stays;
                                                }
                                            },
                                        ),
                                    },
                                };
                            }),
                        };
                    });
                } else {
                    setQuotation((prev) => {
                        return {
                            ...prev,
                            confirmedAmendment: amendment._id,
                            status: "confirmed",
                            employee_reference_number: data.employee_reference_number,
                        };
                    });
                }
            }

            setIsLoading(false);
            setIsModal(false);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again",
            );
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[600px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Confirm Modal </h2>
                    {!edit && (
                        <button
                            className="h-auto bg-transparent text-textColor text-xl"
                            onClick={() => setIsModal(false)}
                        >
                            <MdClose />
                        </button>
                    )}
                </div>
                {amendment?.hotelQuotation?.stays?.length > 0 && (
                    <div className="p-4">
                        {" "}
                        {amendment?.hotelQuotation ? (
                            !amendment?.hotelQuotation.isAlreadyBooked ? (
                                <div>
                                    {amendment?.hotelQuotation?.stays?.map(
                                        (stay, index) => {
                                            let occupancy = {};
                                            let costError = false;

                                            console.log("Call");
                                            stay.hotels.forEach(
                                                (hotel, ind) => {
                                                    console.log(occupancy);

                                                    hotel.roomOccupancies.forEach(
                                                        (rmOcc, index) => {
                                                            const occShortName =
                                                                rmOcc.occupancyShortName;
                                                            // console.log(rmOcc, "romocp");
                                                            if (
                                                                !occupancy[
                                                                    occShortName
                                                                ]
                                                            ) {
                                                                occupancy[
                                                                    occShortName
                                                                ] = {
                                                                    count: 0,
                                                                    cost: hotel.isCustomHotelMarkup
                                                                        ? rmOcc?.price ===
                                                                              null ||
                                                                          rmOcc?.price ===
                                                                              ""
                                                                            ? null
                                                                            : Number(
                                                                                  rmOcc.price,
                                                                              )
                                                                        : rmOcc?.price ===
                                                                                null ||
                                                                            rmOcc?.price ===
                                                                                ""
                                                                          ? null
                                                                          : Number(
                                                                                rmOcc.price,
                                                                            ),
                                                                    error: false,
                                                                    findCount: 0,
                                                                };
                                                            } else {
                                                                if (
                                                                    occShortName ===
                                                                    "SGL"
                                                                )
                                                                    occupancy[
                                                                        occShortName
                                                                    ].cost =
                                                                        hotel.isCustomHotelMarkup
                                                                            ? (rmOcc.price ===
                                                                                  null ||
                                                                                  "") &&
                                                                              occupancy[
                                                                                  occShortName
                                                                              ]
                                                                                  .cost ===
                                                                                  null
                                                                                ? null
                                                                                : Number(
                                                                                      occupancy[
                                                                                          occShortName
                                                                                      ]
                                                                                          .cost,
                                                                                  ) +
                                                                                  Number(
                                                                                      rmOcc.price,
                                                                                  )
                                                                            : rmOcc.price ===
                                                                                    null &&
                                                                                occupancy[
                                                                                    occShortName
                                                                                ]
                                                                                    .cost ===
                                                                                    null
                                                                              ? null
                                                                              : Number(
                                                                                    occupancy[
                                                                                        occShortName
                                                                                    ]
                                                                                        .cost,
                                                                                ) +
                                                                                Number(
                                                                                    rmOcc.price,
                                                                                );
                                                            }
                                                            // console.log(
                                                            //     occShortName,
                                                            //     occupancy[occShortName]?.cost,
                                                            //     rmOcc?.cost
                                                            // );
                                                            occupancy[
                                                                occShortName
                                                            ].count += 1;
                                                            hotel.isCustomHotelMarkup
                                                                ? rmOcc.price ===
                                                                      0 ||
                                                                  rmOcc.price >
                                                                      0
                                                                    ? (occupancy[
                                                                          occShortName
                                                                      ].findCount +=
                                                                          1)
                                                                    : ""
                                                                : rmOcc.price ===
                                                                        0 ||
                                                                    rmOcc.price >
                                                                        0
                                                                  ? (occupancy[
                                                                        occShortName
                                                                    ].findCount +=
                                                                        1)
                                                                  : "";

                                                            if (
                                                                occupancy[
                                                                    occShortName
                                                                ].cost ==
                                                                    null ||
                                                                ""
                                                            ) {
                                                                occupancy[
                                                                    occShortName
                                                                ].error = false;
                                                            } else if (
                                                                occupancy[
                                                                    occShortName
                                                                ].findCount ===
                                                                    occupancy[
                                                                        occShortName
                                                                    ].count &&
                                                                occupancy[
                                                                    occShortName
                                                                ].cost !== null
                                                            ) {
                                                                occupancy[
                                                                    occShortName
                                                                ].error = false;
                                                            } else {
                                                                occupancy[
                                                                    occShortName
                                                                ].error = true;
                                                            }
                                                        },
                                                    );
                                                },
                                            );
                                            Object.keys(occupancy).forEach(
                                                (key) => {
                                                    if (
                                                        occupancy[key].error ===
                                                        true
                                                    ) {
                                                        costError = true;
                                                    }
                                                },
                                            );
                                            return (
                                                <div className="pb-2">
                                                    <div className="flex items-center gap-4 mb-2">
                                                        <input
                                                            type="checkbox"
                                                            name="selectedStay"
                                                            id="selectedStay"
                                                            className="w-[16px] h-[16px]"
                                                            checked={
                                                                data?.selectedStay ==
                                                                index
                                                                    ? true
                                                                    : false
                                                            }
                                                            onChange={(e) => {
                                                                handleCheckChange(
                                                                    e,
                                                                    index,
                                                                );
                                                            }}
                                                        />{" "}
                                                        <h2 className="cust-border  font-[600]">
                                                            Option {index + 1}
                                                        </h2>
                                                    </div>
                                                    <table className="w-full text-left">
                                                        <thead>
                                                            <tr>
                                                                <th className="font-medium text-[15px] border px-[10px]">
                                                                    Name of
                                                                    Hotel
                                                                </th>

                                                                {amendment
                                                                    ?.hotelQuotation
                                                                    ?.stays
                                                                    ?.length >
                                                                    0 &&
                                                                    amendment?.hotelQuotation?.stays[0]?.roomOccupancyList?.map(
                                                                        (
                                                                            roomOccupancy,
                                                                            index,
                                                                        ) => {
                                                                            return (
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
                                                                            );
                                                                        },
                                                                    )}
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-[15px]">
                                                            {stay?.hotels?.map(
                                                                (
                                                                    item,
                                                                    multiHotelIndex,
                                                                ) => {
                                                                    return (
                                                                        <tr
                                                                            key={
                                                                                multiHotelIndex
                                                                            }
                                                                            className=""
                                                                        >
                                                                            <td className="border px-[10px]">
                                                                                {item?.hotelName ||
                                                                                    "N/A"}
                                                                                <br />
                                                                            </td>

                                                                            {multiHotelIndex <
                                                                                1 &&
                                                                                stay?.roomOccupancyList?.map(
                                                                                    (
                                                                                        roomOccupancy,
                                                                                        index,
                                                                                    ) => {
                                                                                        return (
                                                                                            <td
                                                                                                rowSpan={
                                                                                                    stay
                                                                                                        ?.hotels
                                                                                                        ?.length >
                                                                                                    0
                                                                                                        ? stay
                                                                                                              ?.hotels
                                                                                                              ?.length
                                                                                                        : 0
                                                                                                }
                                                                                                key={
                                                                                                    index
                                                                                                }
                                                                                                className="border px-[10px]"
                                                                                            >
                                                                                                {roomOccupancy?.priceWithTransfer ===
                                                                                                    0 ||
                                                                                                roomOccupancy?.priceWithTransfer >
                                                                                                    0
                                                                                                    ? Math.ceil(
                                                                                                          roomOccupancy?.priceWithTransfer,
                                                                                                      ) +
                                                                                                      " " +
                                                                                                      amendment?.quotationCurrency
                                                                                                    : "N/A"}
                                                                                            </td>
                                                                                        );
                                                                                    },
                                                                                )}
                                                                        </tr>
                                                                    );
                                                                },
                                                            )}
                                                        </tbody>
                                                    </table>
                                                    <OccupancySelector
                                                        occupancies={
                                                            stay.roomOccupancyList?.map(
                                                                (occ) =>
                                                                    occ.occupancyShortName,
                                                            ) || []
                                                        }
                                                        rows={
                                                            occupancyCountArray[
                                                                index
                                                            ]
                                                        }
                                                        setRows={(newRows) =>
                                                            updateStayRows(
                                                                index,
                                                                newRows,
                                                            )
                                                        }
                                                    />

                                                    {costError && (
                                                        <div
                                                            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mt-2"
                                                            role="alert"
                                                        >
                                                            <strong className="font-bold">
                                                                Alert!
                                                            </strong>
                                                            <span className="block sm:inline text-[15px] ">
                                                                {" "}
                                                                Cost is missing
                                                                in{" "}
                                                                {Object.keys(
                                                                    occupancy,
                                                                ).map((key) => {
                                                                    if (
                                                                        occupancy[
                                                                            key
                                                                        ]
                                                                            .error ===
                                                                        true
                                                                    ) {
                                                                        return (
                                                                            <span className="pl-1">
                                                                                {
                                                                                    key
                                                                                }
                                                                            </span>
                                                                        );
                                                                    }
                                                                })}
                                                            </span>
                                                            {/* <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
                                                                <svg
                                                                    className="fill-current h-6 w-6 text-red-500"
                                                                    role="button"
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    viewBox="0 0 20 20"
                                                                >
                                                                    <title>
                                                                        Close
                                                                    </title>
                                                                    <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
                                                                </svg>
                                                            </span> */}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        },
                                    )}
                                </div>
                            ) : (
                                <>
                                    {" "}
                                    <div className="mt-5 text-[15px]">
                                        {amendment?.noOfAdults && (
                                            <div>
                                                Per person Adult price:{" "}
                                                {Math.ceil(
                                                    amendment?.perPersonAdultPrice,
                                                )}{" "}
                                                {amendment?.quotationCurrency}
                                            </div>
                                        )}
                                        {amendment?.noOfChildren ? (
                                            <div className="mt-1">
                                                Per person Child price:{" "}
                                                {Math.ceil(
                                                    amendment?.perPersonChildPrice,
                                                )}{" "}
                                                {amendment?.quotationCurrency}
                                            </div>
                                        ) : (
                                            ""
                                        )}
                                    </div>
                                    {/* <div>
                                    {amendment?.hotelQuotation?.stays?.map(
                                        (stay, index) => {
                                            return (
                                                <div className="mt-6">
                                                    <h2 className="cust-border mb-2 font-[600]">
                                                        Stay Option {index + 1}
                                                    </h2>
                                                    <table className="w-full text-left">
                                                        <thead>
                                                            <tr>
                                                                <th className="font-[500] text-[15px] border px-[10px] py-[10px]">
                                                                    Checkin Date
                                                                </th>
                                                                <th className="font-[500] text-[15px] border px-[10px] py-[10px]">
                                                                    Checkout Date
                                                                </th>
                                                                <th className="font-[500] text-[15px] border px-[10px] py-[10px]">
                                                                    Star Category
                                                                </th>
                                                                <th className="font-medium text-[15px] border px-[10px]">
                                                                    Name of Hotel
                                                                </th>
                                                                <th className="font-medium text-[15px] border px-[10px]">
                                                                    Location
                                                                </th>
                                                                {amendment
                                                                    ?.hotelQuotation
                                                                    ?.stays?.length >
                                                                    0 &&
                                                                    amendment?.hotelQuotation?.stays[0]?.roomOccupancyList?.map(
                                                                        (
                                                                            roomOccupancy,
                                                                            index
                                                                        ) => {
                                                                            return (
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
                                                                            );
                                                                        }
                                                                    )}
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-[15px]">
                                                            {stay?.hotels?.map(
                                                                (
                                                                    item,
                                                                    multiHotelIndex
                                                                ) => {
                                                                    return (
                                                                        <tr
                                                                            key={
                                                                                multiHotelIndex
                                                                            }
                                                                            className=""
                                                                        >
                                                                            <td className="border px-[10px] py-[5px]">
                                                                                {item?.checkInDate
                                                                                    ? new Date(
                                                                                          item?.checkInDate
                                                                                      ).toDateString()
                                                                                    : "N/A"}
                                                                            </td>
                                                                            <td className="border px-[10px] py-[5px]">
                                                                                {item?.checkOutDate
                                                                                    ? new Date(
                                                                                          item?.checkOutDate
                                                                                      ).toDateString()
                                                                                    : "N/A"}
                                                                            </td>
                                                                            <td className="border px-[10px] py-[5px]">
                                                                                {item?.starCategory
                                                                                    ? item?.starCategory
                                                                                    : "N/A"}
                                                                            </td>
                                                                            <td className="border px-[10px]">
                                                                                {item?.hotelName ||
                                                                                    "N/A"}
                                                                                <br />
                                                                                {item?.roomOccupancyName && (
                                                                                    <>
                                                                                        <span className="">
                                                                                            *{" "}
                                                                                            {
                                                                                                item?.roomOccupancyName
                                                                                            }
                                                                                        </span>
                                                                                        <br />
                                                                                    </>
                                                                                )}
                                                                                <span className="block mt-1">
                                                                                    *{" "}
                                                                                    {item.isBreakfastIncluded
                                                                                        ? "Breakfast Included"
                                                                                        : "Room Only"}
                                                                                </span>
                                                                                <span className="block mt-1">
                                                                                    *{" "}
                                                                                    {item?.isRefundable
                                                                                        ? "Refundable"
                                                                                        : "Non Refundable"}
                                                                                </span>
                                                                            </td>
                                                                            <td className="border px-[10px]">
                                                                                {item?.city ||
                                                                                    "N/A"}
                                                                            </td>
                                                                            {multiHotelIndex <
                                                                                1 &&
                                                                                stay?.roomOccupancyList?.map(
                                                                                    (
                                                                                        roomOccupancy,
                                                                                        index
                                                                                    ) => {
                                                                                        return (
                                                                                            <td
                                                                                                rowSpan={
                                                                                                    stay
                                                                                                        ?.hotels
                                                                                                        ?.length >
                                                                                                    0
                                                                                                        ? stay
                                                                                                              ?.hotels
                                                                                                              ?.length
                                                                                                        : 0
                                                                                                }
                                                                                                key={
                                                                                                    index
                                                                                                }
                                                                                                className="border px-[10px]"
                                                                                            >
                                                                                                {roomOccupancy?.priceWithTransfer
                                                                                                    ? roomOccupancy?.priceWithTransfer?.toFixed(
                                                                                                          2
                                                                                                      ) +
                                                                                                      " " +
                                                                                                      amendment?.quotationCurrency
                                                                                                    : "N/A"}
                                                                                            </td>
                                                                                        );
                                                                                    }
                                                                                )}
                                                                        </tr>
                                                                    );
                                                                }
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            );
                                        }
                                    )}
                                </div> */}
                                </>
                            )
                        ) : (
                            <div className="mt-5 text-[15px]">
                                {amendment?.noOfAdults && (
                                    <div>
                                        Per person Adult price:{" "}
                                        {Math.ceil(
                                            amendment?.perPersonAdultPrice,
                                        )}{" "}
                                        {amendment?.quotationCurrency}
                                    </div>
                                )}
                                {amendment?.noOfChildren ? (
                                    <div className="mt-1">
                                        Per person Child price:{" "}
                                        {Math.ceil(
                                            amendment?.perPersonChildPrice,
                                        )}{" "}
                                        {amendment?.quotationCurrency}
                                    </div>
                                ) : (
                                    ""
                                )}
                            </div>
                        )}
                    </div>
                )}
                <div className="p-4">
                    <form action="" onSubmit={handleSubmit}>
                        <div className="">
                            <label htmlFor="">Quotation Comments *</label>
                            <textarea
                                type="text"
                                value={data.comments || ""}
                                name="comments"
                                onChange={handleChange}
                                placeholder="Enter Comments"
                                required
                            />
                        </div>

                        <div className="mt-3">
                            <label htmlFor="employee_reference_number">
                                Employee Reference Number
                            </label>
                            <input
                                type="text"
                                id="employee_reference_number"
                                name="employee_reference_number"
                                value={data.employee_reference_number || ""}
                                onChange={handleChange}
                                placeholder="Enter Employee Reference Number"
                            />
                        </div>

                        {isConfirmedQuotation && (
                            <div className="mt-5">
                                <div className="">
                                    <label htmlFor="">
                                        Details of Changes *
                                    </label>
                                    <textarea
                                        type="text"
                                        value={comments.changes_comments || ""}
                                        name="changes_comments"
                                        onChange={handleCommentsChanges}
                                        placeholder="Enter Changes"
                                        required
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="">
                                        Reason for Change *
                                    </label>
                                    <textarea
                                        type="text"
                                        value={comments.reason_for_change || ""}
                                        name="reason_for_change"
                                        onChange={handleCommentsChanges}
                                        placeholder="Enter Reason for Change"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            {!edit && (
                                <button
                                    className="bg-slate-300 text-textColor px-[15px]"
                                    type="button"
                                    onClick={() => setIsModal(false)}
                                >
                                    Cancel
                                </button>
                            )}
                            <button className="w-[160px]">
                                {isLoading ? (
                                    <BtnLoader />
                                ) : (
                                    "Confirm Quotation"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

function OccupancySelector({ occupancies, rows, setRows }) {
    const usedOccupancies = rows.map((r) => r.occupancy);
    const remainingOccupancies = occupancies.filter(
        (o) => !usedOccupancies.includes(o),
    );

    const addRow = () => {
        if (remainingOccupancies.length > 0) {
            setRows([...rows, { occupancy: "", room_count: 1 }]);
        }
    };

    const updateRow = (index, field, value) => {
        const updated = [...rows];
        updated[index] = { ...updated[index], [field]: value };
        setRows(updated);
    };

    const removeRow = (index) => {
        const updated = [...rows];
        updated.splice(index, 1);
        setRows(updated);
    };

    return (
        <div className="my-2 w-full">
            <table className="w-full border text-left text-sm">
                <thead>
                    <tr>
                        <th className="border font-normal px-2 py-1">
                            Occupancy
                        </th>
                        <th className="border px-2 font-normal py-1">
                            Room Count
                        </th>
                        <th className="border px-2 font-normal py-1">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index}>
                            <td className="border px-2 py-1">
                                <select
                                    value={row.occupancy}
                                    onChange={(e) =>
                                        updateRow(
                                            index,
                                            "occupancy",
                                            e.target.value,
                                        )
                                    }
                                    className="border rounded p-1 w-full"
                                >
                                    <option value="">Select</option>
                                    {[
                                        row.occupancy,
                                        ...remainingOccupancies,
                                    ].map((occ) => (
                                        <option key={occ} value={occ}>
                                            {occ}
                                        </option>
                                    ))}
                                </select>
                            </td>
                            <td className="border px-2 py-1">
                                <input
                                    type="number"
                                    min={1}
                                    value={row.room_count}
                                    onChange={(e) =>
                                        updateRow(
                                            index,
                                            "room_count",
                                            Number(e.target.value),
                                        )
                                    }
                                    className="border rounded p-1 w-20"
                                />
                            </td>
                            <td className="border px-2 py-1">
                                <span
                                    className="text-red-600 cursor-pointer underline text-sm"
                                    onClick={() => removeRow(index)}
                                >
                                    Remove
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-between items-center mt-3">
                <span
                    className="text-blue-600 cursor-pointer underline text-sm"
                    onClick={addRow}
                    disabled={remainingOccupancies.length === 0}
                >
                    Add Occupancy
                </span>
            </div>
        </div>
    );
}
