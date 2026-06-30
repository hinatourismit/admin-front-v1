import { GiMeal } from "react-icons/gi";
import LoadingStatus from "./LoadingStatus";
import { PiBuildingsFill } from "react-icons/pi";
import { MdLocationOn, MdSearch, MdSearchOff } from "react-icons/md";
import { FaHotel, FaStar } from "react-icons/fa";
import { config } from "../../constants";
import { formatDate } from "../../utils";
import { useDispatch } from "react-redux";
import {
    addHotel,
    handleAddSingleRate,
    handleHotelsDataChange,
    handleTransferClear,
    removeHotel,
} from "../../redux/slices/quotationSlice";
import React, { useCallback, useMemo, useState } from "react";
import { BtnLoader } from "../../components";
import { BiLoaderCircle } from "react-icons/bi";
import { toast } from "../../utils/toast";
import { TiTick } from "react-icons/ti";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { useSelector } from "react-redux";

const HotelRates = ({
    priceResults = [],
    loading,
    stayIndex = 0,
    setData,
    data,
}) => {
    const { hotelQt } = useSelector((state) => state.quotations);

    const [addedRates, setAddedRates] = useState([]);
    const [stayIndexRef, setStayIndexRef] = useState(stayIndex);

    const addedRatesMemo = useMemo(() => addedRates, [addedRates]);

    function StayHeader({ stayIndexRef }) {
        const dispatch = useDispatch();

        const handleAddStay = () => {
            setStayIndexRef((prev) => prev + 1);
            dispatch(addHotel());
        };

        const handleRemoveStay = () => {
            const ref = stayIndexRef;
            const found = addedRates.some((r) => r.stayIndex === ref);

            console.log(
                !found,
                ref,
                !hotelQt?.stays[ref]?.hotels?.length,
                "HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH"
            );

            !found &&
                !hotelQt?.stays[ref]?.hotels?.length &&
                dispatch(removeHotel(ref));

            setStayIndexRef((prev) => (prev > 0 ? prev - 1 : prev));
        };

        return (
            <div className="flex items-center justify-center gap-3 text-sm text-gray-600 font-medium">
                <button
                    onClick={handleRemoveStay}
                    disabled={stayIndexRef === 0}
                    className={`py-1 px-2 rounded-full border bg-transparent text-gray-600 ${
                        stayIndexRef === 0
                            ? "text-gray-300 border-gray-200 cursor-not-allowed"
                            : "hover:bg-gray-100 border-gray-300"
                    }`}
                >
                    <AiOutlineMinus size={14} />
                </button>

                <span className="text-gray-700">Stay {stayIndexRef + 1}</span>

                <button
                    onClick={handleAddStay}
                    className="py-1 px-2 rounded-full border bg-transparent text-gray-600 hover:bg-gray-100 border-gray-300"
                >
                    <AiOutlinePlus size={14} />
                </button>
            </div>
        );
    }

    return (
        <div>
            {loading ? (
                <div className="text-center">
                    {" "}
                    <LoadingStatus />
                </div>
            ) : priceResults.length === 0 ||
              (priceResults.length &&
                  priceResults?.every((v) => v === null)) ? (
                <div className="flex flex-col justify-center items-center py-10 gap-4">
                    <div className="flex gap-1 justify-center items-center text-center text-sm text-gray-500">
                        <span> No availabilitis or no rates found. </span>
                        <MdSearchOff size={20} />
                    </div>
                </div>
            ) : (
                priceResults?.map((s, sIdx) =>
                    s?.hotels?.map((hotel, hotelIndex) => (
                        <div
                            key={hotel.hotelId}
                            className="mb-6 p-4 border border-gray-200 rounded-lg shadow-sm"
                        >
                            <div className="flex justify-between">
                                <img
                                    src={
                                        hotel?.availability?.hotel?.image
                                            ?.isRelative
                                            ? config.SERVER_URL +
                                              hotel?.availability?.hotel?.image
                                                  ?.path
                                            : hotel?.availability?.hotel?.image
                                                  ?.path
                                    }
                                    alt={hotel.hotelName}
                                    className="w-16 h-16 object-cover rounded-lg mr-4"
                                />
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-800 flex items-center mb-1">
                                        <FaHotel className="mr-2 text-blue-500 text-md" />
                                        {hotel.hotelName}
                                        <div className="flex ml-2 items-center text-yellow-400">
                                            {[
                                                ...Array(
                                                    Number(
                                                        hotel.availability
                                                            ?.hotel
                                                            ?.starCategory
                                                    )
                                                ),
                                            ].map((_, i) => (
                                                <FaStar key={i} />
                                            ))}
                                        </div>
                                    </h4>
                                    <p className="text-sm text-gray-600 flex items-center mb-2">
                                        <MdLocationOn className="mr-1 text-sm text-gray-500" />
                                        {hotel.availability.hotel.address}
                                    </p>
                                </div>

                                <div className="">
                                    <p className="text-xs text-gray-600 flex items-center mb-2 capitalize">
                                        <MdSearch className="mr-0 text-sm text-gray-500" />
                                        <span>
                                            {" "}
                                            {s.suggestionType?.toLowerCase()}
                                        </span>
                                        &nbsp;
                                        {"|"}
                                        <span>
                                            &nbsp;
                                            {formatDate(s.checkInDate)} -{" "}
                                            {formatDate(s.checkOutDate)}
                                        </span>
                                    </p>

                                    <StayHeader stayIndexRef={stayIndexRef} />
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {hotel.rates.map((rate, idx) => (
                                    <Rate
                                        key={
                                            `${rate.roomTypeId}-${rate.boardTypeCode}` +
                                            idx
                                        }
                                        roomTypeId={rate.roomTypeId}
                                        roomType={rate.roomType}
                                        boardTypeCode={rate.boardTypeCode}
                                        roomTypeName={
                                            rate.rate.roomType.roomName
                                        }
                                        boardTypeName={
                                            rate.rate.boardType.boardName
                                        }
                                        boardShortName={
                                            rate.rate.boardType.boardShortName
                                        }
                                        isCustomHotelMarkup={
                                            rate.rate.isCustomHotelMarkup
                                        }
                                        rates={rate.rate.rates}
                                        hotel={hotel}
                                        availability={hotel.availability}
                                        checkIn={s?.checkInDate}
                                        checkOut={s?.checkOutDate}
                                        rateIndex={idx}
                                        sIdx={sIdx}
                                        hotelIndex={hotelIndex}
                                        setAddedRates={setAddedRates}
                                        setData={setData}
                                        data={data}
                                        stayIndexRef={stayIndexRef}
                                        addedRatesMemo={addedRatesMemo}
                                    />
                                ))}
                            </div>
                        </div>
                    ))
                )
            )}
        </div>
    );
};

export default HotelRates;

const Rate = React.memo(function Rate({
    rates,
    roomTypeId,
    boardTypeCode,
    roomTypeName,
    boardTypeName,
    isCustomHotelMarkup,
    roomType,
    boardShortName,
    hotel,
    availability,
    checkIn,
    checkOut,
    rateIndex,
    sIdx,
    hotelIndex,
    setAddedRates,
    setData,
    data,
    stayIndexRef,
    addedRatesMemo,
}) {
    console.log("RENDERING RATE COMPONENT");

    const [isRateAdding, setIsRateAdding] = useState(false);
    const [ratesRef, setRatesRef] = useState(rates);

    const dispatch = useDispatch();
    const handleAddRate = (ratePlan, occupancies) => {
        if (!availability) {
            toast.error("Please select a rate first");
            return;
        }

        setIsRateAdding(true);

        dispatch(
            // handleHotelsDataChange({
            //     data: {
            //         ...data,
            //         hotelId: availability?.hotel?._id,
            //         hotelName: availability?.hotel?.hotelName,
            //         placeName: availability?.hotel?.city?.cityName,
            //         starCategory: availability?.hotel?.starCategory,
            //         hotelData: availability?.hotel,
            //         cityId: availability?.hotel?.city?._id,
            //         areaId: availability?.hotel?.area?._id,
            //         areaName: availability?.hotel?.area?.areaName,
            //         roomOccupancies: occupancies,
            //         cancellationType: ratePlan,
            //         boardTypeCode,
            //         roomTypeId,
            //         boardTypeName,
            //         roomTypeName,
            //         checkInDate: checkIn,
            //         checkOutDate: checkOut,
            //     },
            //     stayIndex: stayIndex,
            //     edit: false,
            // })
            handleAddSingleRate({
                data: {
                    ...data,
                    hotelId: availability?.hotel?._id,
                    hotelName: availability?.hotel?.hotelName,
                    placeName: availability?.hotel?.city?.cityName,
                    starCategory: availability?.hotel?.starCategory,
                    hotelData: availability?.hotel,
                    cityId: availability?.hotel?.city?._id,
                    areaId: availability?.hotel?.area?._id,
                    areaName: availability?.hotel?.area?.areaName,
                    roomOccupancies: ratesRef[ratePlan],
                    isCustomHotelMarkup: Boolean(isCustomHotelMarkup),
                    cancellationType: ratePlan,
                    boardTypeCode,
                    roomTypeId,
                    boardTypeName,
                    roomTypeName,
                    checkInDate: checkIn,
                    checkOutDate: checkOut,
                },
                stayIndex: stayIndexRef,
                edit: false,
            })
        );

        dispatch(handleTransferClear());
        setAddedRates((prev) => {
            const filtered = prev.filter(
                (r) =>
                    !(
                        r.hotelId === availability?.hotel?._id &&
                        r.checkIn === checkIn &&
                        r.checkOut === checkOut &&
                        r.stayIndex === stayIndexRef
                    )
            );

            return [
                ...filtered,
                {
                    hotelId: availability?.hotel?._id,
                    checkIn,
                    checkOut,
                    boardTypeCode,
                    roomTypeId,
                    stayIndex: stayIndexRef,
                    cancellationType: ratePlan,
                },
            ];
        });

        setData((prev) => ({
            ...prev,

            roomTypeId: "",
            boardTypeCode: "",
            hotelName: "",
            starCategory: "",
            cityId: "",
            areaId: "",
            areaName: "",
            roomOccupancies: "",
            hotelData: "",
            cancellationType: "",
            boardTypeName: "",
            roomTypeName: "",
        }));
        setIsRateAdding(false);
    };

    const updateOccupancyPrice = useCallback(
        ({
            queryIndex,
            hotelIndex,
            rateIndex,
            occupancyIndex,
            ratePlan,
            newPrice,
        }) => {
            setRatesRef((prev) => {
                let updated = { ...prev };
                const ratePlanArr = updated[ratePlan];

                // Clone ONLY the occupancy array
                const newRatePlanArr = [...ratePlanArr];
                newRatePlanArr[occupancyIndex] = {
                    ...newRatePlanArr[occupancyIndex],
                    price: newPrice,
                };
                console.log(updated === prev, "UPDATED PRICE RESULTS");
                // Apply only minimal immutable updates
                updated = {
                    ...updated,
                    [ratePlan]: newRatePlanArr, // <--- new array for occupancies
                };
                return updated;
            });
        },
        []
    );

    return (
        <div
            key={`${hotel.hotelId}-${roomTypeId}-${boardTypeCode}`}
            className={"border p-3 rounded-lg bg-gray-50"}
        >
            <div className="flex items-center mb-2">
                <PiBuildingsFill className="mr-2 text-green-600" />
                <h5 className="font-semibold text-gray-800 text-xs">
                    {roomType}
                </h5>
                <div className="flex items-center ml-auto">
                    <GiMeal className="mr-2 text-orange-500" />
                    <p className="text-xs font-medium text-gray-700 capitalize">
                        {boardTypeName} ({boardShortName})
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {Object.entries(ratesRef).map(([ratePlan, occupancies], i) => {
                    const selected = addedRatesMemo.some(
                        (r) =>
                            r.hotelId === availability?.hotel?._id &&
                            r.checkIn === checkIn &&
                            r.checkOut === checkOut &&
                            r.roomTypeId === roomTypeId && // ensure same room
                            r.boardTypeCode === boardTypeCode && // ensure same board
                            r.stayIndex === stayIndexRef &&
                            r.cancellationType === ratePlan
                    );
                    return (
                        <div key={i + ratePlan} className={"col-span-2"}>
                            <div className="flex justify-between items-center">
                                <span className="font-medium text-xs text-blue-600 mb-2">
                                    {ratePlan} Rate Plan
                                </span>
                                <div
                                    onClick={(e) => {
                                        handleAddRate(ratePlan, occupancies);
                                    }}
                                    disabled={isRateAdding || selected}
                                    className={
                                        "font-medium text-xs  mb-2 " +
                                        (isRateAdding || selected
                                            ? ""
                                            : "hover:underline hover:cursor-pointer") +
                                        (selected
                                            ? " text-green-600"
                                            : " text-blue-600")
                                    }
                                >
                                    {isRateAdding ? (
                                        <BiLoaderCircle />
                                    ) : selected ? (
                                        <>
                                            <span className="flex items-center">
                                                Selected <TiTick />
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="flex items-center">
                                                Select <TiTick />
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>
                            {occupancies.map((occ, occIdx) => (
                                <div
                                    key={occ.occupancyShortName + occIdx}
                                    className="flex items-center mb-2"
                                >
                                    <span className="w-1/3 text-xs text-gray-700">
                                        {occ.occupancyShortName}:
                                    </span>
                                    <div className="w-2/3 flex items-center relative text-xs">
                                        <input
                                            type="text"
                                            disabled={!isCustomHotelMarkup}
                                            onChange={(e) => {
                                                updateOccupancyPrice({
                                                    hotelIndex: hotelIndex,
                                                    queryIndex: sIdx,
                                                    newPrice: e.target.value,
                                                    occupancyIndex: occIdx,
                                                    rateIndex: rateIndex,
                                                    ratePlan: ratePlan,
                                                });
                                            }}
                                            value={occ.price ?? ""}
                                            placeholder="Enter Price"
                                            className="w-full pl-8 pr-2 py-1 border rounded-md focus:ring-blue-500 focus:border-blue-500 text-xs"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>
        </div>
    );
});
