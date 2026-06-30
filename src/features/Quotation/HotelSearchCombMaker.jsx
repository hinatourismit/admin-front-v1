import React, { useCallback, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { toast } from "../../utils/toast";
import { HotelSearchSection } from "./HotelSearchSection";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { nanoid } from "@reduxjs/toolkit";

import { TbLayoutGridAdd } from "react-icons/tb";
import { useSelector } from "react-redux";
import LoadingStatus from "./LoadingStatus";
import { MdSearchOff } from "react-icons/md";

const HotelSearchCombMaker = ({
    setPriceResults,
    loading,
    setLoading,
    setSection,
    data,
    setData,
    formatDate,
    checkInDate,
    checkOutDate,
}) => {
    const [selectedHotels, setSelectedHotels] = useState([]);
    const [added, setAdded] = useState(0);
    const [isNotAvailable, setIsNotAvailable] = useState(false);

    const [currentSearch, setCurrentSearch] = useState({
        id: "",
        suggestionType: "",
        checkInDate: formatDate(data?.checkInDate),
        checkOutDate: formatDate(data?.checkOutDate),
        name: "",
        tempId: nanoid(),
    });

    const { noOfAdults, noOfChildren, childrenAges } = useSelector(
        (state) => state.quotations
    );

    const { jwtToken } = useSelector((state) => state.admin);

    // Handler for adding a hotel to the list
    const handleAddHotel = () => {
        if (
            currentSearch.id &&
            currentSearch.suggestionType &&
            currentSearch.checkInDate &&
            currentSearch.checkOutDate
        ) {
            setSelectedHotels([
                ...selectedHotels,
                { ...currentSearch, tempId: nanoid() },
            ]);

            setData((prev) => ({
                ...prev,
                checkInDate: currentSearch.checkInDate,
                checkOutDate: currentSearch.checkOutDate,
            }));
            setCurrentSearch((prev) => ({
                ...prev,
                checkInDate:
                    currentSearch.checkOutDate === formatDate(checkOutDate)
                        ? formatDate(checkInDate)
                        : currentSearch.checkOutDate,
                checkOutDate: formatDate(data?.checkOutDate),
            }));
            // Reset the search inputs after adding

            setAdded((added) => added + 1);
        } else {
            alert("Please select a hotel and dates.");
        }
    };

    // Handler for the final API call
    const handleGetPrices = async () => {
        if (selectedHotels.length === 0) {
            alert("Please add at least one hotel.");
            return;
        }

        setLoading(true);
        // Construct the payload based on the selectedHotels state
        const payload = selectedHotels.map((s) => {
            // Correctly format the date without time zone conversion

            return {
                id: s.id,
                suggestionType: s.suggestionType,
                checkInDate: s.checkInDate,
                checkOutDate: s.checkOutDate,
                rooms: [
                    {
                        noOfAdults: 1,
                        noOfChildren: noOfChildren > 0 ? 1 : 0,
                        childrenAges: noOfChildren > 0 ? [childrenAges[0]] : [],
                    },
                ],
                noOfAdults,
                noOfChildren,
                childrenAges,
            };
        });

        try {
            const response = await axios.post(
                `/quotations/hotels/availability-with-rates`,
                {
                    searchQuery: payload,
                    isTourismFeeIncluded: false,
                    cancellationType: "ALL",
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setPriceResults(response.data?.results); // Set the mock data as the search results

            const notAvailable =
                response.data?.results.length === 0 ||
                (response.data?.results.length &&
                    response.data?.results?.every((v) => v === null));
            setIsNotAvailable(notAvailable);

            if (!notAvailable) {
                setSection(2);
            }
            setLoading(false);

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
            }));
        } catch (error) {
            console.error("Error fetching prices:", error);
            toast.error(error?.response?.data?.error);
        } finally {
            setLoading(false);
        }
    };

    const handleGetHotelDetailsWithEmptyPrices = async () => {
        if (selectedHotels.length === 0) {
            alert("Please add at least one hotel.");
            return;
        }

        setLoading(true);
        // Construct the payload based on the selectedHotels state
        const payload = selectedHotels.map((s) => {
            // Correctly format the date without time zone conversion

            return {
                id: s.id,
                suggestionType: s.suggestionType,
                checkInDate: s.checkInDate,
                checkOutDate: s.checkOutDate,
                rooms: [
                    {
                        noOfAdults: 1,
                        noOfChildren: noOfChildren > 0 ? 1 : 0,
                        childrenAges: noOfChildren > 0 ? [childrenAges[0]] : [],
                    },
                ],
                noOfAdults,
                noOfChildren,
                childrenAges,
            };
        });

        try {
            const response = await axios.post(
                `/quotations/hotels/room-board`,
                {
                    searchQuery: payload,
                    isTourismFeeIncluded: false,
                    cancellationType: "ALL",
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setPriceResults(response.data?.results); // Set the mock data as the search results

            const notAvailable =
                response.data?.results.length === 0 ||
                (response.data?.results.length &&
                    response.data?.results?.every((v) => v === null));
            setIsNotAvailable(notAvailable);

            if (!notAvailable) {
                setSection(2);
            }
            setLoading(false);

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
            }));
        } catch (error) {
            console.error("Error fetching prices:", error);
            toast.error(error?.response?.data?.error);
        } finally {
            setLoading(false);
        }
    };

    // Handler to remove a hotel from the list
    const handleRemoveHotel = (id) => {
        setSelectedHotels(selectedHotels.filter((s) => s.tempId !== id));
    };

    const handleSetSearchQuery = useCallback(
        (s) =>
            setCurrentSearch({
                ...currentSearch,
                id: s.id,
                suggestionType: s.suggestionType,
                name: s.name,
            }),
        []
    );

    const updateDate = (key, d) => {
        setCurrentSearch((prev) => ({
            ...prev,
            [key]: d,
        }));
    };

    return (
        <div className="">
            {loading ? (
                <div className="text-center">
                    {" "}
                    <LoadingStatus />
                </div>
            ) : isNotAvailable ? (
                <div className="flex flex-col justify-center items-center py-10 gap-4">
                    <div className="flex gap-1 justify-center items-center text-center text-sm text-gray-500">
                        <span> No availabilitis or no rates found. </span>
                        <MdSearchOff size={20} />
                    </div>
                    {isNotAvailable && (
                        <div>
                            {" "}
                            <button
                                className={
                                    "px-4 py-2 rounded-md text-white text-sm font-medium " +
                                    (!loading
                                        ? ""
                                        : "bg-gray-400 cursor-not-allowed")
                                }
                                onClick={() =>
                                    handleGetHotelDetailsWithEmptyPrices()
                                }
                                disabled={loading}
                            >
                                Add Hotel
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    {" "}
                    {/* Hotel Search and Date Selection Inputs */}
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                        {/* Assume HotelSearch returns a selected hotel object */}
                        <HotelSearchSection
                            onSelectHotel={(s) =>
                                setCurrentSearch({
                                    ...currentSearch,
                                    id: s.id,
                                    suggestionType: s.suggestionType,
                                    name: s.name,
                                })
                            }
                        />
                        <div className="flex gap-4 mt-2">
                            <div className=" ">
                                <input
                                    type="date"
                                    min={
                                        checkInDate
                                            ? formatDate(checkInDate)
                                            : ""
                                    }
                                    max={
                                        checkOutDate
                                            ? formatDate(checkOutDate)
                                            : ""
                                    }
                                    onChange={(e) => {
                                        updateDate(
                                            "checkInDate",
                                            formatDate(e.target.value)
                                        );
                                    }}
                                    name="checkInDate"
                                    value={currentSearch?.checkInDate}
                                />
                            </div>
                            <div className="">
                                <input
                                    type="date"
                                    min={
                                        checkInDate
                                            ? formatDate(checkInDate)
                                            : ""
                                    }
                                    max={
                                        checkOutDate
                                            ? formatDate(checkOutDate)
                                            : ""
                                    }
                                    name="checkOutDate"
                                    onChange={(e) => {
                                        updateDate(
                                            "checkOutDate",
                                            formatDate(e.target.value)
                                        );
                                    }}
                                    value={currentSearch?.checkOutDate}
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleAddHotel}
                            className={
                                "mt-4 w-full text-white px-4 py-2 rounded-md text-sm font-medium flex justify-center items-center gap-1 " +
                                (currentSearch.id &&
                                currentSearch.checkInDate &&
                                currentSearch.checkOutDate &&
                                currentSearch.suggestionType
                                    ? ""
                                    : "bg-gray-400 cursor-not-allowed")
                            }
                            disabled={
                                !(
                                    currentSearch.id &&
                                    currentSearch.checkInDate &&
                                    currentSearch.checkOutDate &&
                                    currentSearch.suggestionType
                                )
                            }
                        >
                            Add <TbLayoutGridAdd />
                        </button>
                    </div>
                    {/* Display List of Added Hotels */}
                    {selectedHotels.length > 0 && (
                        <div className="mb-4">
                            <h3 className="text-md font-semibold mb-2">
                                Selected Hotels:
                            </h3>
                            <ul className="flex flex-wrap gap-2">
                                {selectedHotels.map((hotel) => (
                                    <li
                                        key={hotel.id}
                                        className="flex-1 min-w-[300px] flex justify-between items-center p-3 border rounded-md bg-white shadow-sm"
                                    >
                                        <span>
                                            <span className="capitalize font-medium text-sm">
                                                {hotel.name}
                                            </span>
                                            <span className="text-gray-500 ml-2 text-sm">
                                                ({formatDate(hotel.checkInDate)}{" "}
                                                to{" "}
                                                {formatDate(hotel.checkOutDate)}
                                                )
                                            </span>
                                        </span>
                                        <button
                                            onClick={() =>
                                                handleRemoveHotel(hotel.tempId)
                                            }
                                            className="text-gray-400 bg-transparent hover:text-red-500"
                                        >
                                            <AiOutlineClose />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {/* Get Prices Button */}
                    <button
                        onClick={handleGetPrices}
                        className={`w-full px-4 py-2 rounded-md text-sm font-medium text-white ${
                            selectedHotels.length === 0
                                ? "bg-gray-400 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={selectedHotels.length === 0 || loading}
                    >
                        {loading ? <BtnLoader /> : "Get Prices"}
                    </button>
                </div>
            )}
        </div>
    );
};

export default HotelSearchCombMaker;
