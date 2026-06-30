import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    addExcusrsion,
    changeExcursion,
    handleExcursionTypeChange,
    handleQuotationDisableChange,
    replaceExcursion,
    updateVehicleTransfer,
} from "../../redux/slices/quotationSlice";
import SingleExcursion from "./SingleExcursion";
import { useHandleClickOutside } from "../../hooks";
import axios from "../../axios";
import { BtnLoader, PageLoader } from "../../components";

export default function ExcursionQuotationForm({ isEdit }) {
    const [searchedExcursions, setSearchedExcursions] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [perPersonTotal, setPerPersonTotal] = useState({
        adult: 0,
        child: 0,
    });

    const [isPriceLoading, setIsPriceLoading] = useState(false);
    const [isTransferPriceLoading, setIsTransferPriceLoading] = useState(false);
    const [excursionType, setExcursionType] = useState("all");

    const [isLoading, setIsLoading] = useState(false);

    const dispatch = useDispatch();
    const dropdownWrapperRef = useRef();
    useHandleClickOutside(dropdownWrapperRef, () => setIsDropdownOpen(false));

    const {
        excursions,
        selectedExcursions,
        selectedExcursionsIds,
        // excursionTransferType,
        isExcursionQuotationDisabled,
        checkInDate,
        noOfAdults,
        noOfChildren,
    } = useSelector((state) => state.quotations);
    const { jwtToken } = useSelector((state) => state.admin);

    // const fetchExcursion = async (text) => {
    //     try {
    //         setSearchedExcursions([]);

    //         setIsLoading(true);
    //         const response = await axios.get(
    //             `/quotations/inital/excursions?text=${text}&date=${checkInDate}&value=${excursionTransferType}`,
    //             {
    //                 headers: { Authorization: `Bearer ${jwtToken}` },
    //             }
    //         );

    //         setSearchedExcursions(response.data);
    //         setIsLoading(false);
    //     } catch (err) {
    //         console.log(err);
    //     }
    // };

    const fetchAllExcursions = async (text) => {
        try {
            setSearchedExcursions([]);

            setIsLoading(true);
            const response = await axios.get(
                `/quotations/inital/excursions/all`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setSearchedExcursions(response.data);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        // if (searchText.length > 2) {
        fetchAllExcursions(searchText);
        // }
    }, []);

    useEffect(() => {
        let adultTotal = 0;
        let childTotal = 0;

        for (let i = 0; i < selectedExcursions?.length; i++) {
            adultTotal += selectedExcursions[i]?.perPersonAdultPrice || 0;
            childTotal += selectedExcursions[i]?.perPersonChildPrice || 0;
        }
        setPerPersonTotal((prev) => {
            return { ...prev, adult: adultTotal, child: childTotal };
        });
    }, [selectedExcursions]);
    console.log(selectedExcursions, "selectedExcursions");

    const handleCheckPrice = async () => {
        try {
            setIsPriceLoading(true);

            const payload = {
                date: checkInDate,
                activities: selectedExcursions.map((exc) => ({
                    activityId: exc.excursionId,
                    value: exc.value === "ticket" ? "all" : exc.value,
                })),
            };

            const response = await axios.post(
                "/quotations/inital/selected/excursions",
                payload,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            if (response?.data?.length) {
                response.data?.forEach((excData) => {
                    if (excData?.excursionType.toLowerCase() === "ticket") {
                        const selectedExc = selectedExcursions.find(
                            (e) => e.excursionId === excData?.activityId,
                        );
                        if (selectedExc?.value.toLowerCase() === "private") {
                            const hasTicketPrice =
                                excData?.base === "hourly-vehicle"
                                    ? Boolean(
                                          excData?.hourlyTicketPrice
                                              ?.hourlyCost,
                                      )
                                    : Boolean(excData?.ticketPrice?.adultPrice);

                            if (!hasTicketPrice) {
                                dispatch(
                                    replaceExcursion({
                                        excursion: excData,
                                        priceLoaded: false,
                                    }),
                                );
                                dispatch(
                                    changeExcursion({
                                        excursionId: excData?.activityId,
                                        key: "error",
                                        value: "Price not found",
                                    }),
                                );
                                return;
                            }
                        }
                    }
                    const selectedExc = selectedExcursions.find(
                        (e) => e.excursionId === excData?.activityId,
                    );
                    if (selectedExc?.value.toLowerCase() === "private") {
                        onTransferChange(selectedExc);
                    }
                    dispatch(
                        replaceExcursion({
                            excursion: excData,
                            priceLoaded: true,
                        }),
                    );

                    // dispatch(
                    //     changeExcursion({
                    //         excursionId: excData?.activityId,
                    //         key: "error",
                    //         value: "",
                    //     }),
                    // );
                });
            }

            selectedExcursions?.forEach((exc) => {
                const found = response?.data?.find(
                    (act) => act?.activityId === exc.excursionId,
                );
                if (!found) {
                    dispatch(
                        changeExcursion({
                            excursionId: exc.excursionId,
                            key: "error",
                            value: "Price not found",
                        }),
                    );
                }
            });
        } catch (error) {
            console.error(error);
        } finally {
            setIsPriceLoading(false);
        }
    };

    const onTransferChange = async (excursion) => {
        try {
            setIsTransferPriceLoading(true);
            const response = await axios.post(
                "/quotations/inital/transfer/excursion",
                {
                    excursionId: excursion.excursionId,
                    noOfPax: noOfAdults + noOfChildren,
                    date: checkInDate,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            // setVehicles(response?.data);
            dispatch(
                updateVehicleTransfer({
                    excursionId: excursion.excursionId,
                    vehicleType: response.data,
                    excursionType: excursion?.excursionType,
                })
            );
            setIsTransferPriceLoading(false);
        } catch (err) {
            console.log(err);
        }
    };
    return (
        <div>
            <div className="flex items-center mb-7 gap-4">
                <input
                    type="checkbox"
                    className="w-[16px] h-[16px]"
                    checked={!isExcursionQuotationDisabled}
                    onChange={(e) =>
                        dispatch(
                            handleQuotationDisableChange({
                                name: "isExcursionQuotationDisabled",
                                value: !e.target.checked,
                            })
                        )
                    }
                />
                <h1 className="text-base font-[600]  text-blue-500">
                    Excursion Quotation
                </h1>
            </div>
            {isExcursionQuotationDisabled === false ? (
                <>
                    <div className="flex items-start gap-[2em] mb-6">
                        <label
                            htmlFor=""
                            className="w-[100%] max-w-[180px]"
                        ></label>
                        <div className="w-full flex flex-wrap items-center gap-5">
                            <div className="flex items-center gap-[10px]">
                                <input
                                    type="radio"
                                    className="w-[16px] h-[16px]"
                                    name="excursion-transfer-type"
                                    defaultChecked
                                    onChange={() => {
                                        // dispatch(
                                        //     handleExcursionTypeChange("all")
                                        // );
                                        setExcursionType("all");
                                    }}
                                />
                                <label htmlFor="" className="mb-0">
                                    Ticket
                                </label>
                            </div>
                            <div className="flex items-center gap-[10px]">
                                <input
                                    type="radio"
                                    className="w-[16px] h-[16px]"
                                    name="excursion-transfer-type"
                                    onChange={() => {
                                        // dispatch(
                                        //     handleExcursionTypeChange("shared")
                                        // );
                                        setExcursionType("shared");
                                    }}
                                />
                                <label htmlFor="" className="mb-0">
                                    Shared
                                </label>
                            </div>
                            <div className="flex items-center gap-[10px]">
                                <input
                                    type="radio"
                                    className="w-[16px] h-[16px]"
                                    name="excursion-transfer-type"
                                    onChange={() => {
                                        // dispatch(
                                        //     handleExcursionTypeChange("private")
                                        // );
                                        setExcursionType("private");
                                    }}
                                />
                                <label htmlFor="" className="mb-0">
                                    Private
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-[2em]">
                        <label htmlFor="" className="w-[100%] max-w-[180px]">
                            Excursions
                        </label>
                        <div className="w-full">
                            <div className="">
                                <div
                                    className="relative"
                                    ref={dropdownWrapperRef}
                                >
                                    <input
                                        type="text"
                                        placeholder="Search here..."
                                        onChange={(e) =>
                                            setSearchText(e.target.value)
                                        }
                                        onFocus={() => setIsDropdownOpen(true)}
                                    />
                                    {isDropdownOpen && (
                                        <div className="absolute top-[100%] left-0 right-0 bg-[#fff] max-h-[200px] overflow-y-auto shadow-lg">
                                            {isLoading ? (
                                                <div className="flex items-center justify-center h-full gap-[10px] p-5">
                                                    <span className="text-sm text-gray-500">
                                                        <PageLoader />{" "}
                                                    </span>
                                                </div>
                                            ) : (
                                                <>
                                                    {searchedExcursions?.length <
                                                    1 ? (
                                                        <div className="flex items-center justify-center h-full gap-[10px] p-5">
                                                            <span className="text-sm text-gray-500">
                                                                No Excursions
                                                                Found
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        searchedExcursions
                                                            ?.filter(
                                                                (excursion) => {
                                                                    if (
                                                                        !searchText ||
                                                                        searchText.trim() ===
                                                                            ""
                                                                    )
                                                                        return true; // return all
                                                                    return excursion.activity?.name
                                                                        ?.toLowerCase()
                                                                        .includes(
                                                                            searchText.toLowerCase()
                                                                        );
                                                                }
                                                            )
                                                            ?.map(
                                                                (
                                                                    excursion,
                                                                    index
                                                                ) => {
                                                                    return (
                                                                        <div
                                                                            key={
                                                                                index
                                                                            }
                                                                            className={
                                                                                "flex items-center gap-[10px] px-4 py-[7px] hover:bg-[#f6f6f6] cursor-pointer text-sm " +
                                                                                (selectedExcursionsIds?.includes(
                                                                                    excursion?.activityId
                                                                                )
                                                                                    ? "cursor-not-allowed"
                                                                                    : "cursor-pointer")
                                                                            }
                                                                            onClick={() => {
                                                                                if (
                                                                                    !selectedExcursionsIds?.includes(
                                                                                        excursion?.activityId
                                                                                    )
                                                                                ) {
                                                                                    dispatch(
                                                                                        addExcusrsion(
                                                                                            {
                                                                                                excursion,
                                                                                                // excursionTransferType,
                                                                                                excursionType,
                                                                                            }
                                                                                        )
                                                                                    );
                                                                                    setIsDropdownOpen(
                                                                                        false
                                                                                    );
                                                                                }
                                                                            }}
                                                                        >
                                                                            <span
                                                                                className={
                                                                                    "flex items-center justify-center w-[18px] h-[18px] min-w-[18px] min-h-[18px] rounded-full " +
                                                                                    (selectedExcursionsIds?.includes(
                                                                                        excursion?.activityId
                                                                                    )
                                                                                        ? "bg-green-200 text-green-500"
                                                                                        : "bg-blue-200 text-blue-500")
                                                                                }
                                                                            >
                                                                                {selectedExcursionsIds?.includes(
                                                                                    excursion?.activityId
                                                                                )
                                                                                    ? "-"
                                                                                    : "+"}
                                                                            </span>
                                                                            <span className="leading-[22px]">
                                                                                {
                                                                                    excursion?.activity.name?.split(
                                                                                        "+"
                                                                                    )[0]
                                                                                }{" "}
                                                                                <span className="text-blue-500">
                                                                                    {excursion?.activity.name?.split(
                                                                                        "+"
                                                                                    )[1] &&
                                                                                        "+ " +
                                                                                            excursion?.activity?.name?.split(
                                                                                                "+"
                                                                                            )[1]}
                                                                                </span>
                                                                                <span className="capitalize text-gray-500">
                                                                                    {" "}
                                                                                    -{" "}
                                                                                    {excursion?.excursionType ===
                                                                                    "ticket"
                                                                                        ? "Ticket With Transfer"
                                                                                        : excursion?.excursionType}
                                                                                </span>
                                                                            </span>
                                                                        </div>
                                                                    );
                                                                }
                                                            )
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-5">
                                {!selectedExcursions &&
                                selectedExcursions?.length < 1 ? (
                                    <span className="text-sm text-gray-500">
                                        No Excursions Selected!
                                    </span>
                                ) : (
                                    [...selectedExcursions]
                                        .slice(0)
                                        .reverse()
                                        ?.map((excursion) => {
                                            return (
                                                <SingleExcursion
                                                    key={excursion?.excursionId}
                                                    excursion={excursion}
                                                    // excursionTransferType={
                                                    //     excursionType
                                                    // }
                                                    isEdit={isEdit}
                                                    isPriceLoadingParent={
                                                        isPriceLoading ||
                                                        isTransferPriceLoading
                                                    }
                                                />
                                            );
                                        })
                                )}
                            </div>
                        </div>
                    </div>
                    {selectedExcursions?.length ? (
                        <div>
                            {" "}
                            <button
                                className={"px-2 text-sm bg-green-500"}
                                disabled={isPriceLoading}
                                onClick={() =>
                                    !isPriceLoading && handleCheckPrice()
                                }
                            >
                                {isPriceLoading ? (
                                    <BtnLoader />
                                ) : (
                                    "Check All Prices"
                                )}
                            </button>
                        </div>
                    ) : (
                        <></>
                    )}
                    <div className="flex items-start gap-[2em] mt-8 text-sm">
                        <label htmlFor="" className="w-[100%] max-w-[180px]">
                            Per Person Adult Total
                        </label>
                        <span className="font-medium">
                            {perPersonTotal?.adult?.toFixed(2)} AED
                        </span>
                    </div>
                    <div className="flex items-start gap-[2em] mt-5 text-sm">
                        <label htmlFor="" className="w-[100%] max-w-[180px]">
                            Per Person Child Total
                        </label>
                        <span className="font-medium">
                            {perPersonTotal?.child?.toFixed(2)} AED
                        </span>
                    </div>
                </>
            ) : (
                ""
            )}
            {/* <div className="flex items-center gap-[10px] mt-5">
                <input
                    type="checkbox"
                    className="w-[16px] h-[16px]"
                    checked={isExcursionQuotationDisabled}
                    onChange={(e) =>
                        dispatch(
                            handleQuotationDisableChange({
                                name: "isExcursionQuotationDisabled",
                                value: e.target.checked,
                            })
                        )
                    }
                />
                <label htmlFor="" className="mb-0">
                    Please check this box if you don't need supplement quotation
                </label>
            </div> */}
        </div>
    );
}
