import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { BsClipboardPlus } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";

import {
    addNewMultiHotel,
    removeHotel,
    removeMultiHotel,
    clearTransferDetails,
    handleTransferClear,
} from "../../redux/slices/quotationSlice";
import { formatDate } from "../../utils";
import HotelAlreadyAvailableSearchModal from "./HotelAlreadyAvailableSearchModal";
import HotelSearchModal from "./HotelSearchModal";
import StayMultiHotelForm from "./StayMultiHotelForm";
import HotelSearchModalV2 from "./HotelSearchModalV2";

const tourFee = {
    "2 star": 10,
    "3 star": 10,
    "4 star": 15,
    "5 star": 20,
    "7 star": 20,
    apartment: 0,
};

export default function SingleHotelForm({ stay, stayIndex }) {
    const dispatch = useDispatch();
    const { hotelQt, isAlreadyBooked, checkInDate, checkOutDate } = useSelector(
        (state) => state.quotations
    );
    const [isModal, setIsModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [occupancy, setOccupancy] = useState({});
    const [costError, setCostSerror] = useState(false);
    const costCheck = async () => {
        try {
            let occupancy = {};
            setCostSerror(false);

            console.log("Call");
            stay.hotels.forEach((hotel, ind) => {
                console.log(occupancy);

                hotel.roomOccupancies.forEach((rmOcc, index) => {
                    console.log(rmOcc, "rmOcc");
                    const occShortName = rmOcc.occupancyShortName;
                    // console.log(rmOcc, "romocp");
                    if (!occupancy[occShortName]) {
                        occupancy[occShortName] = {
                            count: 0,
                            cost: hotel.isCustomHotelMarkup
                                ? rmOcc?.price === null || rmOcc?.price === ""
                                    ? null
                                    : Number(rmOcc.price)
                                : rmOcc?.price === null || rmOcc?.price === ""
                                ? null
                                : Number(rmOcc.price),
                            error: false,
                            findCount: 0,
                        };
                    } else {
                        // if (occShortName === "SGL")
                        occupancy[occShortName].cost = hotel.isCustomHotelMarkup
                            ? (rmOcc.price === null || rmOcc.price === "") &&
                              (occupancy[occShortName].cost === null ||
                                  occupancy[occShortName].cost === "")
                                ? null
                                : Number(occupancy[occShortName].cost) +
                                  Number(rmOcc.price)
                            : (rmOcc.price === null || rmOcc.price === "") &&
                              (occupancy[occShortName]?.cost === null ||
                                  occupancy[occShortName]?.cost === "")
                            ? null
                            : Number(occupancy[occShortName].cost) +
                              Number(rmOcc.price);
                    }
                    // console.log(
                    //     occShortName,
                    //     occupancy[occShortName]?.cost,
                    //     rmOcc?.cost
                    // );
                    occupancy[occShortName].count += 1;
                    hotel.isCustomHotelMarkup
                        ? rmOcc.price === 0 || rmOcc.price > 0
                            ? (occupancy[occShortName].findCount += 1)
                            : ""
                        : rmOcc.price === 0 || rmOcc.price > 0
                        ? (occupancy[occShortName].findCount += 1)
                        : "";

                    if (occupancy[occShortName].cost == null || "") {
                        occupancy[occShortName].error = false;
                    } else if (
                        occupancy[occShortName]?.findCount ===
                            occupancy[occShortName]?.count &&
                        occupancy[occShortName].cost !== null
                    ) {
                        occupancy[occShortName].error = false;
                    } else {
                        occupancy[occShortName].error = true;
                    }
                });
            });
            Object.keys(occupancy).forEach((key) => {
                if (occupancy[key].error === true) {
                    setCostSerror(true);
                }
            });

            setOccupancy(occupancy);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        costCheck();
    }, [stay?.hotels]);

    // console.log(occupancy, "occupancy");

    console.log(costError, occupancy, "costerror");

    return (
        <div className="border border-dashed p-5 mt-7 bg-[#f9f9f9]">
            <div className="mb-7 flex items-center justify-between gap-[10px]">
                <h2 className="text-[15px] font-[500]">Stay {stayIndex + 1}</h2>
                <button
                    type="button"
                    className="p-0 h-auto text-red-500 text-lg"
                    onClick={(e) => {
                        dispatch(removeHotel(stayIndex));
                        dispatch(handleTransferClear());
                    }}
                >
                    <IoMdClose />
                </button>
            </div>
            <div className="">
                {stay?.hotels?.map((hotel, hotelIndex) => (
                    <StayMultiHotelForm
                        key={hotel.hotelId}
                        stay={stay}
                        hotelIndex={hotelIndex}
                        hotel={hotel}
                        stayIndex={stayIndex}
                        setIsModal={setIsModal}
                        setIsEdit={setIsEdit}
                        isEdit={isEdit}
                        isModal={isModal}
                        occupancy={occupancy}
                    />
                ))}
                {formatDate(
                    new Date(
                        stay?.hotels[stay?.hotels?.length - 1]?.checkOutDate
                    )
                ) === formatDate(new Date(checkOutDate)) ? (
                    ""
                ) : (
                    <div className=" h-[180px] border-dashed border p-5 bg-stone-200">
                        <div className=" h-full w-full  ">
                            <div
                                className="h-full w-full border border-dashed bg-stone-100 "
                                onClick={() => {
                                    setIsModal(true);
                                    setIsEdit(false);
                                    // dispatch(addNewMultiHotel(stayIndex));
                                    // dispatch(
                                    //     clearTransferDetails({ name: "transfers" })
                                    // );
                                    dispatch(handleTransferClear());
                                }}
                            >
                                <div className=" flex h-full flex-col items-center justify-center text-blue-500 hover:text-blue-300 ">
                                    <p className="text-4xl">
                                        <BsClipboardPlus />
                                    </p>
                                    <p className="text-[15px] pt-2 text-gray-700">
                                        Add hotel
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {costError && (
                    <div
                        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                        role="alert"
                    >
                        <strong className="font-bold">Alert!</strong>
                        <span className="block sm:inline text-[15px] ">
                            {" "}
                            Cost is missing in{" "}
                            {Object.keys(occupancy).map((key) => {
                                if (occupancy[key].error === true) {
                                    return <span className="pl-1">{key}</span>;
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
                                <title>Close</title>
                                <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
                            </svg>
                        </span> */}
                    </div>
                )}
            </div>
            {isModal && !isEdit ? (
                isAlreadyBooked ? (
                    <HotelAlreadyAvailableSearchModal
                        stay={stay}
                        stayIndex={stayIndex}
                        setIsModal={setIsModal}
                        edit={false}
                        setIsEdit={setIsEdit}
                    />
                ) : (
                    //                     <HotelSearchModal
                    //     stay={stay}
                    //     stayIndex={stayIndex}
                    //     setIsModal={setIsModal}
                    //     edit={false}
                    //     setIsEdit={setIsEdit}
                    // />
                    <HotelSearchModalV2
                        stayIndex={stayIndex}
                        setIsModal={setIsModal}
                    />
                )
            ) : (
                ""
            )}

            {/* {isModal && !isEdit ? (
                <HotelSearchModal
                    stay={stay}
                    stayIndex={stayIndex}
                    setIsModal={setIsModal}
                    edit={false}
                    setIsEdit={setIsEdit}
                />
            ) : (
                ""
            )} */}
        </div>
    );
}
