import React, { useState, useRef } from "react";
import { MdClose } from "react-icons/md";
import HotelSearchCombMaker from "./HotelSearchCombMaker";
import HotelRates from "./HotelRates";
import { useSelector } from "react-redux";

const HotelSearchModalV2 = ({ hotel, hotelIndex, stayIndex, setIsModal }) => {
    const [loading, setLoading] = useState(false);
    const wrapperRef = useRef();

    const [section, setSection] = useState(1);
    const [priceResults, setPriceResults] = useState([]);

    function formatDate(dateString) {
        const date = new Date(dateString);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const formattedDate = `${year}-${month}-${day}`;

        return formattedDate;
    }

    const {
        hotels,
        noOfAdults,
        noOfChildren,
        childrenAges,
        checkOutDate,
        checkInDate,
        cities,
        areas,
        states,
        hotelQt,
        isTourismFeeIncluded,
    } = useSelector((state) => state.quotations);

    const [data, setData] = useState({
        checkOutDate: hotel?.checkOutDate
            ? formatDate(hotel?.checkOutDate)
            : checkOutDate
            ? new Date(checkOutDate)
            : "",
        checkInDate: hotel?.checkInDate
            ? formatDate(hotel?.checkInDate)
            : hotelQt?.stays[stayIndex]?.hotels?.length > 0
            ? formatDate(
                  hotelQt?.stays[stayIndex]?.hotels[
                      hotelQt?.stays[stayIndex]?.hotels?.length - 1
                  ]?.checkOutDate
              )
            : checkInDate
            ? new Date(checkInDate)
            : "",
        // checkOutDate: hotel?.checkOutDate || "",
        // checkInDate: hotel?.checkInDate || "",
        hotelId: hotel?.hotelId || "",
        roomTypeId: hotel?.roomTypeId || "",
        boardTypeCode: hotel?.boardTypeCode || "",
        hotelName: hotel?.hotelName || "",
        starCategory: hotel?.starCategory || "",
        cityId: hotel?.city?._id || "",
        areaId: hotel?.area?._id || "",
        areaName: hotel?.area?.areaName || "",
        roomOccupancies: hotel?.roomOccupancies,

        hotelData: hotel?.hotelData || "",
        cancellationType: "",
        rooms: [
            {
                noOfAdults: 1,
                noOfChildren: noOfChildren > 0 ? 1 : 0,
                childrenAges: noOfChildren > 0 ? [childrenAges[0]] : [],
            },
        ],
    });

    return (
        <div className="fixed inset-0  w-full h-full bg-[#fff5] flex items-center justify-center z-10 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-[1300px] md:h-[600px] h-[720px] rounded shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto p-5 flex flex-col"
            >
                <div className="font-medium flex items-center justify-between border-b p-4 flex-shrink-0">
                    <p>Add Hotel Rates</p>
                    <button
                        onClick={() => setIsModal(false)}
                        className="h-auto bg-transparent text-textColor text-xl"
                    >
                        <MdClose />
                    </button>
                </div>

                <div className="mt-4 flex-1 overflow-y-auto">
                    <div className={section === 1 ? "block" : "hidden"}>
                        <HotelSearchCombMaker
                            setPriceResults={setPriceResults}
                            loading={loading}
                            setLoading={setLoading}
                            setSection={setSection}
                            data={data}
                            setData={setData}
                            formatDate={formatDate}
                            checkInDate={checkInDate}
                            checkOutDate={checkOutDate}
                        />
                    </div>
                    <div className={section === 2 ? "block" : "hidden"}>
                        <HotelRates
                            priceResults={priceResults}
                            loading={loading}
                            data={data}
                            setData={setData}
                            stayIndex={stayIndex}
                            hotelIndex={hotelIndex}
                            setPriceResults={setPriceResults}
                        />
                    </div>
                </div>

                {section === 2 && (
                    <div className="mt-4 flex justify-end gap-2 flex-shrink-0">
                        <button
                            className={
                                "px-4 py-2 rounded-md text-white text-sm font-medium " +
                                (!loading
                                    ? ""
                                    : "bg-gray-400 cursor-not-allowed")
                            }
                            onClick={() => setSection(section - 1)}
                            disabled={loading}
                        >
                            Back
                        </button>
                        <button
                            className={
                                "px-4 py-2 rounded-md text-white text-sm font-medium " +
                                (!loading
                                    ? ""
                                    : "bg-gray-400 cursor-not-allowed")
                            }
                            onClick={() => setIsModal(false)}
                            disabled={loading}
                        >
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HotelSearchModalV2;
