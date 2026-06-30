import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "../../../../axios";

import {
    addExcusrsion,
    changeExcursion,
    changeExcursionPerPersonPrice,
    changeExcursionPrice,
    changeExcursionTransferData,
    changeExcursionType,
    removeSelectedExcursion,
    replaceExcursion,
    updateVehicleTransfer,
} from "../../../../redux/slices/quotationSlice";
import { Loader } from "../../../../components";
import Info from "../../../../components/Info";
import getFreeChildCount from "../../../../utils/getFreeChildCount";

export default function SingleExcursion({
    excursion,
    isPriceLoadingParent,
    isRemovable,
    setNewExcursionIds,
    disableAll,
}) {
    const [globalExcursion, setGlobalExcursion] = useState({});

    const {
        selectedExcursionsIds,
        selectedExcursions,
        excursions,
        noOfAdults,
        noOfChildren,
        checkInDate,
        childrenAges,
    } = useSelector((state) => state.quotations);

    const [error, setError] = useState("");
    const [info, setInfo] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isPriceLoading, setIsPriceLoading] = useState(isPriceLoadingParent);
    const { jwtToken } = useSelector((state) => state.admin);
    const [vehicles, setVehicles] = useState([]);
    const [edit, setEdit] = useState(excursion?.isEdit || true);
    const [excursionType, setExcursionType] = useState(
        excursion.value === "ticket" ? "all" : excursion.value || "all",
    );

    const [customTransferPrice, setCustomTransferPrice] = useState(0);

    const dispatch = useDispatch();
    useEffect(() => {
        setIsPriceLoading(isPriceLoadingParent);
        excursion?.error && setError(excursion?.error);
    }, [isPriceLoadingParent]);

    useEffect(() => {
        const selectedExc = excursions?.find(
            (obj) => obj?.activityId === excursion?.excursionId,
        );

        console.log(selectedExc, excursions, "selected excursion 12345 ");

        setGlobalExcursion(selectedExc);
    }, [excursions, excursion.excursionId]);

     const minHourDecrease = () => {
        if (excursion?.hourCount > globalExcursion?.minHour) {
            dispatch(changeExcursion({
                excursionId: excursion?.excursionId,
                key: "hourCount",
                value:excursion?.hourCount - 1 ,
            }))
        }
    };

    const minHourIncrease = () => {
            dispatch(changeExcursion({
                excursionId: excursion?.excursionId,
                key: "hourCount",
                value:excursion?.hourCount + 1 ,
            }))
    };

    const onTransferChange = async (type) => {
        try {
            console.log(
                "type SSS ",
                type,
                excursionType,
                edit,
                excursion?.isEdit,
            );
            if (
                (type === "private" || excursionType === "private") &&
                excursion?.isEdit === false
            ) {
                console.log("type ", type);

                setIsLoading(true);
                setError("");

                const response = await axios.post(
                    "/quotations/inital/transfer/excursion",
                    {
                        excursionId: excursion.excursionId,
                        noOfPax: noOfAdults + noOfChildren,
                        date: checkInDate,
                    },
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    },
                );

                setVehicles(response?.data);
                dispatch(
                    updateVehicleTransfer({
                        excursionId: excursion.excursionId,
                        vehicleType: response.data,
                        excursionType: excursion?.excursionType,
                    }),
                );
                setEdit(false);
                setIsLoading(false);
            }
        } catch (err) {
            setIsLoading(false);
            setError(
                err?.response?.data?.error ||
                    "Something went wrong! try again..",
            );
            console.log(err);
        }
    };

    useEffect(() => {
        onTransferChange(excursion?.value);
    }, [excursionType, excursion?.value]);

    useEffect(() => {
        if (
            excursion &&
            excursion.value &&
            globalExcursion &&
            Object.keys(globalExcursion).length > 0
        ) {
            let totalPax =
                (!isNaN(noOfAdults) ? Number(noOfAdults) : 0) +
                (!isNaN(noOfChildren) ? Number(noOfChildren) : 0);

            let calculatedAdultPrice = 0;
            let calculatedChildPrice = 0;

            const childFree = globalExcursion?.activity?.childFree;
            const infantFree = globalExcursion?.activity?.infantFree;
            const childAgeLimit = globalExcursion?.activity?.childAgeLimit;
            const infantAgeLimit = globalExcursion?.activity?.infantAgeLimit;

            const freeChildCount = getFreeChildCount({
                childrenAges,
                childFree,
                infantFree,
                childAgeLimit,
                infantAgeLimit,
            });

            if (freeChildCount > 0 && excursion?.excursionType === "ticket") {
                setInfo(
                    `${freeChildCount} child/infant passenger(s) are free of charge as per the excursion policy.`,
                );
            } else {
                setInfo("");
            }

            console.log(globalExcursion, "globalExcursion");

            if (excursion?.excursionType === "transfer") {
                if (excursion?.value === "private") {
                    let totalPvtTransferPrice = 0;

                    for (let i = 0; i < excursion?.vehicleType?.length; i++) {
                        let vehicleType = excursion?.vehicleType[i];
                        totalPvtTransferPrice +=
                            vehicleType?.price * vehicleType?.count;
                    }
                    let divVal = 1;

                    divVal = totalPax;

                    calculatedAdultPrice = totalPvtTransferPrice / divVal;
                    calculatedChildPrice = totalPvtTransferPrice / divVal;
                } else if (excursion?.value === "shared") {
                    const adultPrice = excursion?.isCustomPrice
                        ? excursion.adultPrice
                        : globalExcursion?.sicPrice?.price;
                    const childPrice = excursion?.isCustomPrice
                        ? excursion?.childPrice
                        : globalExcursion?.sicPrice?.price;
                    calculatedAdultPrice = adultPrice;
                    calculatedChildPrice = childPrice;
                }
            } else if (excursion?.excursionType === "ticket") {
                if (excursion?.value === "ticket") {
                    console.log(
                        globalExcursion?.ticketPrice?.childPrice,
                        "sharedddddddddddddddddddddd calllllllllllll",
                        globalExcursion?.ticketPrice?.adultPrice,
                    );

                    const totalPaxForHourly = totalPax - freeChildCount;

                    const unitsNeeded = Math.ceil(
                        totalPaxForHourly / globalExcursion?.capacity || 0,
                    );

                    const baseHourlyCost =
                        (globalExcursion?.hourlyTicketPrice?.hourlyCost || 0) * (excursion?.hourCount || 1);

                    let hourlyCost = baseHourlyCost;

                    const totalHourlyCost = unitsNeeded * hourlyCost;

                    let perPaxHourlyPrice =
                        totalPaxForHourly > 0
                            ? totalHourlyCost / totalPaxForHourly
                            : 0;

                    const markup = globalExcursion?.commonAttr?.adultMarkup?.markup || 0;
                    const markupType = globalExcursion?.commonAttr?.adultMarkup?.markupType || "flat";

                    if (markupType === "percentage") {
                        perPaxHourlyPrice = perPaxHourlyPrice + perPaxHourlyPrice * (markup / 100);
                    } else if (markupType === "flat") {
                        perPaxHourlyPrice = perPaxHourlyPrice + markup;
                    }

                    const adultBasePrice =
                        globalExcursion?.base === "hourly-vehicle"
                            ? perPaxHourlyPrice
                            : globalExcursion?.ticketPrice?.adultPrice;
                    const childBasePrice =
                        globalExcursion?.base === "hourly-vehicle"
                            ? perPaxHourlyPrice
                            : globalExcursion?.ticketPrice?.childPrice;

                    const adultPrice = excursion?.isCustomPrice
                        ? excursion.adultPrice
                        : adultBasePrice;
                    const childPrice = excursion?.isCustomPrice
                        ? excursion.childPrice
                        : childBasePrice;

                    calculatedAdultPrice = adultPrice;
                    calculatedChildPrice = childPrice;
                } else if (excursion?.value === "shared") {
                    const adultPrice = excursion?.isCustomPrice
                        ? excursion.adultPrice
                        : globalExcursion?.sicWithTicket?.adultPrice;
                    const childPrice = excursion?.isCustomPrice
                        ? excursion.childPrice
                        : globalExcursion?.sicWithTicket?.childPrice;

                    calculatedAdultPrice = adultPrice;
                    calculatedChildPrice = childPrice;
                } else if (excursion?.value === "private") {
                    let totalPvtTransferPrice = 0;

                    for (let i = 0; i < excursion?.vehicleType?.length; i++) {
                        console.log(
                            excursion?.vehicleType[i],
                            "excursion?.vehicleType[i] excursion",
                        );
                        let vehicleType = excursion?.vehicleType[i];
                        totalPvtTransferPrice +=
                            vehicleType?.price * vehicleType?.count;
                    }
                    let divVal = 1;

                    divVal = totalPax;

                    let totalPvtPrice = totalPvtTransferPrice / divVal;

                    const totalPaxForHourly = totalPax - freeChildCount;

                    const unitsNeeded = Math.ceil(
                        totalPaxForHourly / globalExcursion?.capacity || 0,
                    );
                    
                    const baseHourlyCost =
                        (globalExcursion?.hourlyTicketPrice?.hourlyCost || 0) * (excursion?.hourCount || 1);

                    let hourlyCost = baseHourlyCost;

                    const totalHourlyCost =
                        unitsNeeded * hourlyCost || 0;

                    let perPaxHourlyPrice =
                        totalPaxForHourly > 0
                            ? totalHourlyCost / totalPaxForHourly
                            : 0;

                    const markup = globalExcursion?.commonAttr?.adultMarkup?.markup || 0;
                    const markupType = globalExcursion?.commonAttr?.adultMarkup?.markupType || "flat";

                    if (markupType === "percentage") {
                        perPaxHourlyPrice = perPaxHourlyPrice + perPaxHourlyPrice * (markup / 100);
                    } else if (markupType === "flat") {
                        perPaxHourlyPrice = perPaxHourlyPrice + markup;
                    }

                    const adultBasePrice =
                        globalExcursion?.base === "hourly-vehicle"
                            ? perPaxHourlyPrice
                            : globalExcursion?.ticketPrice?.adultPrice;
                    const childBasePrice =
                        globalExcursion?.base === "hourly-vehicle"
                            ? perPaxHourlyPrice
                            : globalExcursion?.ticketPrice?.childPrice;

                    const adultPrice = excursion?.isCustomPrice
                        ? excursion.adultPrice
                        : adultBasePrice;
                    const childPrice = excursion?.isCustomPrice
                        ? excursion.childPrice
                        : childBasePrice;

                    calculatedAdultPrice = totalPvtPrice + adultPrice;
                    calculatedChildPrice = totalPvtPrice + childPrice;
                }
            }

            dispatch(
                changeExcursionPerPersonPrice({
                    _id: excursion?.excursionId,
                    perPersonAdultPrice: calculatedAdultPrice,
                    perPersonChildPrice: calculatedChildPrice,
                    isCustomPrice: Boolean(excursion?.isCustomPrice),
                }),
            );
        }
    }, [
        excursion,
        excursions,
        noOfAdults,
        noOfChildren,
        globalExcursion,
        vehicles,
        excursion?.hourCount
    ]);

    const handleCheckPrice = async (activityId) => {
        try {
            setIsPriceLoading(true);

            const payload = { 
                date: checkInDate,
                activities: [
                    {
                        activityId,
                        value: excursionType,
                    },
                ],
            };
            setError("");

            const response = await axios.post(
                "/quotations/inital/selected/excursions",
                payload,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            if (!response?.data?.[0]) {
                setError("Price not found");
            } else {
                const excData = response?.data?.[0];
                if (excursionType === "private") {
                    if (excData?.excursionType === "ticket") {
                        const hasTicketPrice =
                            excData?.base === "hourly-vehicle"
                                ? Boolean(
                                      excData?.hourlyTicketPrice?.hourlyCost,
                                  )
                                : Boolean(excData?.ticketPrice?.adultPrice);

                        if (!hasTicketPrice) {
                            setError("Price not found");
                            return;
                        }
                    }
                    console.log("calling thiss ")
                    onTransferChange(excursionType);
                }
                dispatch(
                    replaceExcursion({
                        excursion: excData,
                        priceLoaded: !response?.data[0] ? false : true,
                        excursionType,
                    }),
                );

                dispatch(
                    changeExcursion({
                        excursionId: excData?.activityId,
                        key: "error",
                        value: "",
                    }),
                );
            }
        } catch (error) {
            console.error(error);
            setError(error?.response?.data?.error);
        } finally {
            setIsPriceLoading(false);
        }
    };

    console.log(excursions, "excursions");
    console.log(excursion, "excursion bbbbb");
    return (
        <div className="mb-6 bg-[#f6f6f6] p-4">
            <div className="flex items-start gap-[10px] ">
                <input
                    type="checkbox"
                    className="w-[16px] h-[16px] min-w-[16px] min-h-[16px] mt-[4px]"
                    disabled={!isRemovable || disableAll}
                    onChange={() => {
                        if (
                            selectedExcursionsIds?.includes(
                                excursion?.excursionId,
                            )
                        ) {
                            setNewExcursionIds((prev) =>
                                prev.filter(
                                    (id) => id !== excursion?.excursionId,
                                ),
                            );

                            dispatch(
                                removeSelectedExcursion(excursion?.excursionId),
                            );
                        } else {
                            dispatch(addExcusrsion({ excursion }));
                        }
                    }}
                    checked={selectedExcursionsIds?.includes(
                        excursion?.excursionId,
                    )}
                />

                <label htmlFor="" className="mb-0 font-[500]">
                    {excursion?.excursionName} -{" "}
                    <span className="capitalize text-orange-500 leading-[24px]">
                        {excursion?.excursionType === "ticket"
                            ? "Ticket With Transfer"
                            : excursion?.excursionType}
                    </span>
                    {excursion?.excursionType === "regular" &&
                        " - " + excursion?.prices?.price1 + " AED"}
                </label>
            </div>

            {!excursion.priceLoaded ? (
                <>
                    <div className="mt-4">
                        {!excursion.isCustomPrice && (
                            <select
                                className="w-full"
                                disabled={disableAll}
                                value={excursionType || ""}
                                onChange={(e) => {
                                    setExcursionType(e.target.value);
                                    dispatch(
                                        changeExcursionType({
                                            value: e.target.value,
                                            _id: excursion?.excursionId,
                                        }),
                                    );
                                    // setEdit(false);

                                    // onTransferChange(
                                    //     excursion?.excursionId,
                                    //     e.target.value
                                    // );
                                }}
                            >
                                <option value="" hidden>
                                    Select Type
                                </option>
                                <option value="all">Ticket Only</option>
                                <option value="shared">Shared</option>
                                <option value="private">Private</option>
                            </select>
                        )}

                        {excursion.isCustomPrice && (
                            <div className="flex items-center gap-4 flex-wrap mt-4">
                                {/* ====== TRANSFER SELECT ====== */}
                                {excursion?.excursionType === "transfer" && (
                                    <ExcursionTypeSelect
                                        excursion={excursion}
                                        globalExcursion={globalExcursion}
                                        dispatch={dispatch}
                                        onTransferChange={onTransferChange}
                                        setEdit={setEdit}
                                    />
                                )}

                                {/* ====== TRANSFER PRIVATE ====== */}
                                {excursion?.value?.toLowerCase() ===
                                    "private" &&
                                    excursion?.excursionType?.toLowerCase() ===
                                        "transfer" && (
                                        <VehicleTypeList
                                            globalVehicleData={
                                                globalExcursion?.privateTransfer
                                            }
                                            excursion={excursion}
                                            isLoading={
                                                isPriceLoadingParent ||
                                                isLoading
                                            }
                                            dispatch={dispatch}
                                            disableAll={disableAll}
                                        />
                                    )}

                                {/* ====== TICKET SELECT ====== */}
                                {excursion?.excursionType?.toLowerCase() ===
                                    "ticket" && (
                                    <ExcursionTypeSelect
                                        excursion={excursion}
                                        globalExcursion={globalExcursion}
                                        dispatch={dispatch}
                                        onTransferChange={onTransferChange}
                                        setEdit={setEdit}
                                        isTicket
                                        disableAll={disableAll}
                                    />
                                )}

                                {/* ====== TICKET PRIVATE ====== */}
                                {excursion?.value?.toLowerCase() ===
                                    "private" &&
                                    excursion?.excursionType?.toLowerCase() ===
                                        "ticket" && (
                                        <VehicleTypeList
                                            globalVehicleData={
                                                globalExcursion?.privateTransferTicket
                                            }
                                            excursion={excursion}
                                            isLoading={
                                                isPriceLoadingParent ||
                                                isLoading
                                            }
                                            dispatch={dispatch}
                                            disableAll={disableAll}
                                        />
                                    )}
                            </div>
                        )}
                    </div>
                    <div className="mt-4 flex items-center gap-2 justify-between">
                        {" "}
                        <span
                            className={
                                "px-2 text-sm " +
                                (!isPriceLoading
                                    ? "hover:cursor-pointer text-blue-500 hover:underline"
                                    : "")
                            }
                            disabled={isPriceLoading}
                            onClick={() =>
                                !isPriceLoading &&
                                handleCheckPrice(excursion?.excursionId)
                            }
                        >
                            {isPriceLoading ? <Loader /> : "Check Price"}
                        </span>
                        {error && (
                            <span className="text-sm text-red-500 block">
                                {error}
                            </span>
                        )}
                    </div>
                </>
            ) : (
                <>
                    {" "}
                    {excursion?.excursionType !== "regular" && (
                        <div className="flex items-center gap-4 flex-wrap mt-4">
                            {excursion?.excursionType === "transfer" && (
                                <select
                                    className="w-full"
                                    disabled={disableAll}
                                    value={excursion?.value.toLowerCase() || ""}
                                    onChange={(e) => {
                                        dispatch(
                                            changeExcursionType({
                                                value: e.target.value,
                                                _id: excursion?.excursionId,
                                            }),
                                        );
                                        setEdit(false);

                                        onTransferChange(
                                            excursion?.excursionId,
                                            e.target.value,
                                        );
                                    }}
                                >
                                    <option value="" hidden>
                                        Select Type
                                    </option>
                                    {(excursion?.isCustomPrice ||
                                        (globalExcursion?.sicPrice &&
                                            globalExcursion?.sicPrice
                                                ?.price)) && (
                                        <option value="shared">Shared</option>
                                    )}

                                    {globalExcursion?.privateTransfer
                                        ?.vehicleType?.length > 0 && (
                                        <option value="private">Private</option>
                                    )}
                                </select>
                            )}

                            {excursion?.value?.toLowerCase() === "private" &&
                                excursion?.excursionType?.toLowerCase() ===
                                    "transfer" &&
                                (isPriceLoadingParent || isLoading ? (
                                    <Loader />
                                ) : (
                                    <div className="grid grid-cols-2 gap-[1.5em] w-full">
                                        {globalExcursion?.privateTransfer?.vehicleType?.map(
                                            (vehTY) => (
                                                <div key={vehTY.vehicle?._id}>
                                                    <div className="flex items-center gap-[10px]">
                                                        <input
                                                            type="checkbox"
                                                            className="w-[16px] h-[16px]"
                                                            name="is7SeaterTransfer"
                                                            disabled={
                                                                disableAll
                                                            }
                                                            checked={
                                                                excursion?.vehicleType?.find(
                                                                    (vt) => {
                                                                        return (
                                                                            vt?.vehicle?.toString() ===
                                                                            vehTY.vehicle?._id?.toString()
                                                                        );
                                                                    },
                                                                ) !==
                                                                    undefined ||
                                                                false
                                                            }
                                                            onChange={(e) => {
                                                                dispatch(
                                                                    changeExcursionTransferData(
                                                                        {
                                                                            name1: "vehicleType",
                                                                            value: vehTY
                                                                                .vehicle
                                                                                ._id,
                                                                            _id: excursion.excursionId,
                                                                            name2: "vehicle",
                                                                            vehicleId:
                                                                                vehTY
                                                                                    .vehicle
                                                                                    ._id,
                                                                            price: globalExcursion?.privateTransfer?.vehicleType?.find(
                                                                                (
                                                                                    vt,
                                                                                ) => {
                                                                                    return (
                                                                                        vt?.vehicle?._id.toString() ===
                                                                                        vehTY?.vehicle?._id?.toString()
                                                                                    );
                                                                                },
                                                                            )
                                                                                .price,
                                                                        },
                                                                    ),
                                                                );
                                                            }}
                                                        />
                                                        <label
                                                            htmlFor="is7SeaterTransfer"
                                                            className="mb-0"
                                                        >
                                                            {
                                                                vehTY?.vehicle
                                                                    ?.name
                                                            }
                                                        </label>
                                                    </div>
                                                    {excursion?.vehicleType?.find(
                                                        (vt) => {
                                                            return (
                                                                vt?.vehicle?.toString() ===
                                                                vehTY.vehicle?._id?.toString()
                                                            );
                                                        },
                                                    ) && (
                                                        <select
                                                            type="number"
                                                            disabled={
                                                                disableAll
                                                            }
                                                            className="w-full mt-3"
                                                            name="sevenSeaterCount"
                                                            value={
                                                                excursion?.vehicleType?.find(
                                                                    (vt) => {
                                                                        return (
                                                                            vt?.vehicle?.toString() ===
                                                                            vehTY.vehicle?._id?.toString()
                                                                        );
                                                                    },
                                                                ).count || ""
                                                            }
                                                            onChange={(e) => {
                                                                dispatch(
                                                                    changeExcursionTransferData(
                                                                        {
                                                                            name1: "vehicleType",
                                                                            value: e
                                                                                .target
                                                                                .value,
                                                                            _id: excursion?.excursionId,
                                                                            name2: "count",
                                                                            vehicleId:
                                                                                vehTY
                                                                                    .vehicle
                                                                                    ?._id,
                                                                            price: globalExcursion?.isCustomPrice
                                                                                ? globalExcursion?.customTransferPrice
                                                                                : vehTY
                                                                                      .vehicle
                                                                                      ?.price,
                                                                        },
                                                                    ),
                                                                );
                                                            }}
                                                        >
                                                            {Array.from(
                                                                { length: 10 },
                                                                (_, index) => (
                                                                    <option
                                                                        key={
                                                                            index
                                                                        }
                                                                        value={
                                                                            index +
                                                                            1
                                                                        }
                                                                    >
                                                                        {index +
                                                                            1}
                                                                    </option>
                                                                ),
                                                            )}
                                                        </select>
                                                    )}
                                                    {excursion?.isCustomPrice &&
                                                        (excursion?.vehicleType?.find(
                                                            (vt) => {
                                                                return (
                                                                    vt?.vehicle?.toString() ===
                                                                    vehTY.vehicle?._id?.toString()
                                                                );
                                                            },
                                                        ) !== undefined ||
                                                            false) && (
                                                            <div className="flex items-center gap-2 mt-2">
                                                                <span className="text-sm w-16">
                                                                    Transfer:
                                                                </span>
                                                                <input
                                                                    type="text"
                                                                    inputMode="decimal"
                                                                    value={
                                                                        excursion?.vehicleType?.find(
                                                                            (
                                                                                vt,
                                                                            ) => {
                                                                                return (
                                                                                    vt?.vehicle?.toString() ===
                                                                                    vehTY?.vehicle?._id?.toString()
                                                                                );
                                                                            },
                                                                        )
                                                                            ?.price ??
                                                                        ""
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) => {
                                                                        const customTransferPrice =
                                                                            parseFloat(
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            ) ||
                                                                            0;

                                                                        // // Save to local state for UI
                                                                        // setCustomTransferPrice(
                                                                        //     customTransferPrice
                                                                        // );

                                                                        // 🔹 Step 1: Calculate total pax

                                                                        dispatch(
                                                                            changeExcursionTransferData(
                                                                                {
                                                                                    name1: "vehicleType",
                                                                                    name2: "price",
                                                                                    value: customTransferPrice,
                                                                                    _id: excursion.excursionId,
                                                                                    vehicleId:
                                                                                        vehTY
                                                                                            ?.vehicle
                                                                                            ?._id,
                                                                                },
                                                                            ),
                                                                        );

                                                                        // 🔹 Step 3: Calculate total transfer cost per pax
                                                                        // let totalPvtTransferPrice = 0;
                                                                        // updatedVehicleTypes?.forEach(
                                                                        //     (v) => {
                                                                        //         totalPvtTransferPrice +=
                                                                        //             v.price *
                                                                        //             v.count;
                                                                        //     }
                                                                        // );
                                                                        // const pvtTransferCost =
                                                                        //     totalPax
                                                                        //         ? totalPvtTransferPrice /
                                                                        //           totalPax
                                                                        //         : 0;

                                                                        // // 🔹 Step 4: Combine with existing ticket prices
                                                                        // const finalAdult =
                                                                        //     (globalExcursion?.customAdultTicketPrice ||
                                                                        //         0) +
                                                                        //     pvtTransferCost;
                                                                        // const finalChild =
                                                                        //     (globalExcursion?.customChildTicketPrice ||
                                                                        //         0) +
                                                                        //     pvtTransferCost;

                                                                        // 🔹 Step 5: Dispatch to Redux
                                                                        // dispatch(
                                                                        //     changeExcursionPerPersonPrice(
                                                                        //         {
                                                                        //             _id: excursion?.excursionId,
                                                                        //             perPersonAdultPrice:
                                                                        //                 finalAdult,
                                                                        //             perPersonChildPrice:
                                                                        //                 finalChild,
                                                                        //             isCustomPrice: true,
                                                                        //         }
                                                                        //     )
                                                                        // );

                                                                        // // (Optional) If you want to sync vehicles in store with custom price:
                                                                        // dispatch(
                                                                        //     changeExcursionTransferData(
                                                                        //         {
                                                                        //             name1: "vehicleType",
                                                                        //             value: updatedVehicleTypes,
                                                                        //             _id: excursion?.excursionId,
                                                                        //             name2: "vehicle",
                                                                        //         }
                                                                        //     )
                                                                        // );
                                                                    }}
                                                                    className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                                                />
                                                            </div>
                                                        )}
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ))}

                            {/* TICKET TYPE START HERE  */}
                            {excursion?.excursionType?.toLowerCase() ===
                                "ticket" && (
                                <div className="flex items-center gap-2 w-full">
                                    <select
                                        className="w-full"
                                        disabled={disableAll}
                                        name=""
                                        onChange={(e) => {
                                            dispatch(
                                                changeExcursionType({
                                                    _id: excursion?.excursionId,
                                                    value: e.target.value,
                                                }),
                                            );
                                            setEdit(false);

                                            onTransferChange(
                                                excursion?.excursionId,
                                                e.target.value,
                                            );
                                        }}
                                        value={
                                            excursion?.value?.toLowerCase() ||
                                            ""
                                        }
                                    >
                                        <option value="" hidden>
                                            Select Type
                                        </option>

                                        <option value="ticket">
                                            Ticket Only
                                        </option>
                                        {(excursion?.isCustomPrice ||
                                            globalExcursion?.sicWithTicket
                                                ?.adultPrice) && (
                                            <option value="shared">
                                                Shared
                                            </option>
                                        )}
                                        {globalExcursion?.privateTransferTicket
                                            ?.vehicleType?.length > 0 && (
                                            <option value="private">
                                                Private
                                            </option>
                                        )}
                                    </select>
                                </div>
                            )}

                            {excursion?.value?.toLowerCase() === "private" &&
                                excursion?.excursionType?.toLowerCase() ===
                                    "ticket" &&
                                (isPriceLoadingParent || isLoading ? (
                                    <Loader />
                                ) : (
                                    <div className="grid grid-cols-2 gap-[1.5em] w-full">
                                        {globalExcursion?.privateTransferTicket?.vehicleType?.map(
                                            (vehTY) => (
                                                <div key={vehTY.vehicle?._id}>
                                                    <div className="flex items-center gap-[10px]">
                                                        <input
                                                            type="checkbox"
                                                            className="w-[16px] h-[16px]"
                                                            name="is7SeaterTransfer"
                                                            disabled={
                                                                disableAll
                                                            }
                                                            checked={
                                                                excursion?.vehicleType?.find(
                                                                    (vt) => {
                                                                        return (
                                                                            vt?.vehicle?.toString() ===
                                                                            vehTY.vehicle?._id?.toString()
                                                                        );
                                                                    },
                                                                ) !==
                                                                    undefined ||
                                                                false
                                                            }
                                                            onChange={(e) => {
                                                                dispatch(
                                                                    changeExcursionTransferData(
                                                                        {
                                                                            name1: "vehicleType",
                                                                            value: vehTY
                                                                                .vehicle
                                                                                ?._id,
                                                                            _id: excursion?.excursionId,
                                                                            name2: "vehicle",
                                                                            vehicleId:
                                                                                vehTY
                                                                                    .vehicle
                                                                                    ?._id,
                                                                            price: globalExcursion?.privateTransferTicket?.vehicleType?.find(
                                                                                (
                                                                                    vt,
                                                                                ) => {
                                                                                    return (
                                                                                        vt?.vehicle?._id?.toString() ===
                                                                                        vehTY.vehicle?._id?.toString()
                                                                                    );
                                                                                },
                                                                            )
                                                                                .price,
                                                                        },
                                                                    ),
                                                                );
                                                            }}
                                                        />
                                                        <label
                                                            htmlFor="is7SeaterTransfer"
                                                            className="mb-0"
                                                        >
                                                            {
                                                                vehTY.vehicle
                                                                    ?.name
                                                            }
                                                        </label>
                                                    </div>
                                                    {excursion?.vehicleType?.find(
                                                        (vt) => {
                                                            return (
                                                                vt?.vehicle?.toString() ===
                                                                vehTY?.vehicle?._id?.toString()
                                                            );
                                                        },
                                                    ) && (
                                                        <select
                                                            type="number"
                                                            disabled={
                                                                disableAll
                                                            }
                                                            className="w-full mt-3"
                                                            name="count"
                                                            value={
                                                                excursion?.vehicleType?.find(
                                                                    (vt) => {
                                                                        return (
                                                                            vt?.vehicle?.toString() ===
                                                                            vehTY.vehicle?._id.toString()
                                                                        );
                                                                    },
                                                                )?.count || ""
                                                            }
                                                            onChange={(e) => {
                                                                dispatch(
                                                                    changeExcursionTransferData(
                                                                        {
                                                                            name1: "vehicleType",
                                                                            value: e
                                                                                .target
                                                                                .value,
                                                                            _id: excursion?.excursionId,
                                                                            name2: "count",
                                                                            vehicleId:
                                                                                vehTY
                                                                                    .vehicle
                                                                                    ?._id,
                                                                        },
                                                                    ),
                                                                );
                                                            }}
                                                        >
                                                            {Array.from(
                                                                { length: 10 },
                                                                (_, index) => (
                                                                    <option
                                                                        key={
                                                                            index
                                                                        }
                                                                        value={
                                                                            index +
                                                                            1
                                                                        }
                                                                    >
                                                                        {index +
                                                                            1}
                                                                    </option>
                                                                ),
                                                            )}
                                                        </select>
                                                    )}
                                                    {excursion?.isCustomPrice &&
                                                        (excursion?.vehicleType?.find(
                                                            (vt) => {
                                                                return (
                                                                    vt?.vehicle?.toString() ===
                                                                    vehTY.vehicle?._id?.toString()
                                                                );
                                                            },
                                                        ) !== undefined ||
                                                            false) && (
                                                            <div className="flex items-center gap-2 mt-2">
                                                                <span className="text-sm w-16">
                                                                    Transfer:
                                                                </span>
                                                                <input
                                                                    type="text"
                                                                    inputMode="decimal"
                                                                    value={
                                                                        excursion?.vehicleType?.find(
                                                                            (
                                                                                vt,
                                                                            ) => {
                                                                                return (
                                                                                    vt?.vehicle?.toString() ===
                                                                                    vehTY?.vehicle?._id?.toString()
                                                                                );
                                                                            },
                                                                        )
                                                                            ?.price ??
                                                                        ""
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) => {
                                                                        const customTransferPrice =
                                                                            parseFloat(
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            ) ||
                                                                            0;

                                                                        // // Save to local state for UI
                                                                        // setCustomTransferPrice(
                                                                        //     customTransferPrice
                                                                        // );

                                                                        // 🔹 Step 1: Calculate total pax

                                                                        dispatch(
                                                                            changeExcursionTransferData(
                                                                                {
                                                                                    name1: "vehicleType",
                                                                                    name2: "price",
                                                                                    value: customTransferPrice,
                                                                                    _id: excursion.excursionId,
                                                                                    vehicleId:
                                                                                        vehTY
                                                                                            ?.vehicle
                                                                                            ?._id,
                                                                                },
                                                                            ),
                                                                        );

                                                                        // 🔹 Step 3: Calculate total transfer cost per pax
                                                                        // let totalPvtTransferPrice = 0;
                                                                        // updatedVehicleTypes?.forEach(
                                                                        //     (v) => {
                                                                        //         totalPvtTransferPrice +=
                                                                        //             v.price *
                                                                        //             v.count;
                                                                        //     }
                                                                        // );
                                                                        // const pvtTransferCost =
                                                                        //     totalPax
                                                                        //         ? totalPvtTransferPrice /
                                                                        //           totalPax
                                                                        //         : 0;

                                                                        // // 🔹 Step 4: Combine with existing ticket prices
                                                                        // const finalAdult =
                                                                        //     (globalExcursion?.customAdultTicketPrice ||
                                                                        //         0) +
                                                                        //     pvtTransferCost;
                                                                        // const finalChild =
                                                                        //     (globalExcursion?.customChildTicketPrice ||
                                                                        //         0) +
                                                                        //     pvtTransferCost;

                                                                        // 🔹 Step 5: Dispatch to Redux
                                                                        // dispatch(
                                                                        //     changeExcursionPerPersonPrice(
                                                                        //         {
                                                                        //             _id: excursion?.excursionId,
                                                                        //             perPersonAdultPrice:
                                                                        //                 finalAdult,
                                                                        //             perPersonChildPrice:
                                                                        //                 finalChild,
                                                                        //             isCustomPrice: true,
                                                                        //         }
                                                                        //     )
                                                                        // );

                                                                        // // (Optional) If you want to sync vehicles in store with custom price:
                                                                        // dispatch(
                                                                        //     changeExcursionTransferData(
                                                                        //         {
                                                                        //             name1: "vehicleType",
                                                                        //             value: updatedVehicleTypes,
                                                                        //             _id: excursion?.excursionId,
                                                                        //             name2: "vehicle",
                                                                        //         }
                                                                        //     )
                                                                        // );
                                                                    }}
                                                                    className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                                                />
                                                            </div>
                                                        )}
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ))}
                        </div>
                    )}
                    {
                        globalExcursion?.base === 'hourly-vehicle' && (
                            <div className="flex items-center mt-2 gap-3">
                                <label className='m-0' htmlFor="">Hour Count:</label>
                                <button
                                    onClick={minHourDecrease}
                                    className={"h-5 px-1 bg-gray-200 rounded-full text-sm text-black " + (excursion?.hourCount === globalExcursion?.minHour && "cursor-not-allowed")}
                                >
                                    -
                                </button>

                                <span className="text-sm text-center font-semibold">{excursion?.hourCount}</span>

                                <button
                                    onClick={minHourIncrease}
                                    className="h-5 px-1 bg-gray-200 rounded-full text-sm text-black"
                                >
                                    +
                                </button>
                            </div>
                        )
                     }
                    {!excursion?.isCustomPrice && (
                        <div className="text-sm grid grid-cols-2 gap-4 items-start mt-2">
                            {/* ✅ Adult Price */}
                            <div className="flex flex-col space-y-2">
                                <span className="font-medium text-gray-700">
                                    Adult Price:
                                </span>

                                <span className="font-medium">
                                    {excursion?.perPersonAdultPrice?.toFixed(2)}{" "}
                                    AED
                                </span>
                            </div>

                            {/* ✅ Child Price */}
                            <div className="flex flex-col space-y-2">
                                <span className="font-medium text-gray-700">
                                    Child Price:
                                </span>

                                <span className="font-medium">
                                    {excursion?.perPersonChildPrice?.toFixed(2)}{" "}
                                    AED
                                </span>
                            </div>
                        </div>
                    )}
                </>
            )}

            {info && (
                <div className="mt-2">
                    <Info info={info} />
                </div>
            )}

            {/* Custom Price Checkbox */}
            <div className="flex items-center space-x-2 mb-2 mt-2">
                <input
                    type="checkbox"
                    id={`customPrice-${excursion._id}`}
                    checked={Boolean(excursion?.isCustomPrice)}
                    disabled={disableAll}
                    onChange={(e) => {
                        const isChecked = e.target.checked;

                        if (!isChecked) {
                            dispatch(
                                changeExcursionPerPersonPrice({
                                    _id: excursion?.excursionId,
                                    perPersonAdultPrice:
                                        excursion?.perPersonAdultPrice ?? 0,
                                    perPersonChildPrice:
                                        excursion?.perPersonChildPrice ?? 0,
                                    isCustomPrice: false,
                                }),
                            );
                        } else {
                            dispatch(
                                changeExcursionPerPersonPrice({
                                    _id: excursion?.excursionId,
                                    perPersonAdultPrice:
                                        excursion?.perPersonAdultPrice ?? 0,
                                    perPersonChildPrice:
                                        excursion?.perPersonChildPrice ?? 0,
                                    isCustomPrice: true,
                                }),
                            );
                        }
                    }}
                    className="cursor-pointer accent-blue-600 w-4"
                />
                <label
                    htmlFor={`customPrice-${excursion._id}`}
                    className="cursor-pointer text-gray-700 font-medium mt-1.5"
                >
                    Use Custom Price
                </label>
            </div>
            <div className="text-sm grid grid-cols-2 gap-4 items-start">
                {/* ✅ Adult Price */}
                <div className="flex flex-col space-y-2">
                    {excursion?.isCustomPrice && (
                        <>
                            <span className="font-medium text-gray-700">
                                Adult Price:
                            </span>
                            {/* 🎯 Private Transfer + Ticket Case */}
                            {excursion?.value?.toLowerCase() === "private" &&
                            excursion?.excursionType?.toLowerCase() ===
                                "ticket" &&
                            globalExcursion?.privateTransferTicket?.vehicleType
                                ?.length > 0 ? (
                                <div className="flex flex-col gap-2">
                                    {/* Ticket Price */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm w-16">
                                            Ticket:
                                        </span>
                                        <input
                                            type="text"
                                            inputMode="decimal"
                                            value={excursion?.adultPrice ?? ""}
                                            onChange={(e) => {
                                                const adultTicketPrice =
                                                    parseFloat(
                                                        e.target.value,
                                                    ) || 0;

                                                // setGlobalExcursion(
                                                //     (prev) => ({
                                                //         ...prev,
                                                //         perPersonAdultPrice:
                                                //             adultTicketPrice,
                                                //     })
                                                // );

                                                dispatch(
                                                    changeExcursionPrice({
                                                        _id: excursion?.excursionId,
                                                        adultPrice:
                                                            adultTicketPrice,
                                                        childPrice:
                                                            excursion?.childPrice,
                                                    }),
                                                );
                                            }}
                                            className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    {/* Final Preview */}
                                    <div className="text-blue-600 text-sm font-semibold mt-1">
                                        Final:{" "}
                                        {(
                                            excursion?.perPersonAdultPrice || 0
                                        ).toFixed(2)}{" "}
                                        AED
                                    </div>
                                </div>
                            ) : (
                                // 🧭 Normal (No Transfer)
                                <div className="flex flex-col gap-1">
                                    {excursion?.value?.toLowerCase() !==
                                        "private" && (
                                        <input
                                            type="text"
                                            inputMode="decimal"
                                            value={excursion?.adultPrice ?? ""}
                                            onChange={(e) => {
                                                const newAdultPrice =
                                                    parseFloat(
                                                        e.target.value,
                                                    ) || 0;

                                                // setGlobalExcursion(
                                                //     (prev) => ({
                                                //         ...prev,
                                                //         perPersonAdultPrice:
                                                //             newAdultPrice,
                                                //     })
                                                // );

                                                dispatch(
                                                    changeExcursionPrice({
                                                        _id: excursion?.excursionId,
                                                        adultPrice:
                                                            newAdultPrice,
                                                        childPrice:
                                                            excursion?.childPrice,
                                                    }),
                                                );

                                                // dispatch(
                                                //     changeExcursionPerPersonPrice(
                                                //         {
                                                //             _id: excursion?.excursionId,
                                                //             perPersonAdultPrice:
                                                //                 newAdultPrice,
                                                //             perPersonChildPrice:
                                                //                 excursion?.perPersonChildPrice ??
                                                //                 0,
                                                //             isCustomPrice: true,
                                                //         }
                                                //     )
                                                // );
                                            }}
                                            className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                        />
                                    )}

                                    <div className="text-blue-600 text-sm font-semibold mt-1">
                                        Final:{" "}
                                        {(
                                            excursion?.perPersonAdultPrice ?? 0
                                        ).toFixed(2)}{" "}
                                        AED
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* ✅ Child Price */}
                <div className="flex flex-col space-y-2">
                    {excursion?.isCustomPrice && (
                        <>
                            <span className="font-medium text-gray-700">
                                Child Price:
                            </span>
                            {excursion?.value?.toLowerCase() === "private" &&
                            excursion?.excursionType?.toLowerCase() ===
                                "ticket" &&
                            globalExcursion?.privateTransferTicket?.vehicleType
                                ?.length > 0 ? (
                                <div className="flex flex-col gap-2">
                                    {/* Ticket Price */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm w-16">
                                            Ticket:
                                        </span>
                                        <input
                                            type="text"
                                            inputMode="decimal"
                                            value={excursion?.childPrice ?? ""}
                                            onChange={(e) => {
                                                const childTicketPrice =
                                                    parseFloat(
                                                        e.target.value,
                                                    ) || 0;

                                                // setGlobalExcursion(
                                                //     (prev) => ({
                                                //         ...prev,
                                                //         perPersonChildPrice:
                                                //             childTicketPrice,
                                                //     })
                                                // );

                                                dispatch(
                                                    changeExcursionPrice({
                                                        _id: excursion?.excursionId,
                                                        adultPrice:
                                                            excursion?.adultPrice,
                                                        childPrice:
                                                            childTicketPrice,
                                                    }),
                                                );

                                                // dispatch(
                                                //     changeExcursionPerPersonPrice(
                                                //         {
                                                //             _id: excursion?.excursionId,
                                                //             perPersonAdultPrice:
                                                //                 (globalExcursion?.customAdultTicketPrice ||
                                                //                     0) +
                                                //                 (globalExcursion?.customTransferPrice ||
                                                //                     0),
                                                //             perPersonChildPrice:
                                                //                 childTicketPrice +
                                                //                 (globalExcursion?.customTransferPrice ||
                                                //                     0),
                                                //             isCustomPrice: true,
                                                //         }
                                                //     )
                                                // );
                                            }}
                                            className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div className="text-blue-600 text-sm font-semibold mt-1">
                                        Final:{" "}
                                        {(
                                            excursion?.perPersonChildPrice || 0
                                        ).toFixed(2)}{" "}
                                        AED
                                    </div>
                                </div>
                            ) : (
                                // 🧭 Normal (No Transfer)
                                <div className="flex flex-col gap-1">
                                    {excursion?.value?.toLowerCase() !==
                                        "private" && (
                                        <input
                                            type="text"
                                            inputMode="decimal"
                                            value={excursion?.childPrice ?? ""}
                                            onChange={(e) => {
                                                const newChildPrice =
                                                    parseFloat(
                                                        e.target.value,
                                                    ) || 0;

                                                dispatch(
                                                    changeExcursionPrice({
                                                        _id: excursion?.excursionId,
                                                        adultPrice:
                                                            excursion?.adultPrice,
                                                        childPrice:
                                                            newChildPrice,
                                                    }),
                                                );
                                                // setGlobalExcursion(
                                                //     (prev) => ({
                                                //         ...prev,
                                                //         perPersonChildPrice:
                                                //             newChildPrice,
                                                //     })
                                                // );

                                                // dispatch(
                                                //     changeExcursionPerPersonPrice(
                                                //         {
                                                //             _id: excursion?.excursionId,
                                                //             perPersonAdultPrice:
                                                //                 excursion?.perPersonAdultPrice ??
                                                //                 0,
                                                //             perPersonChildPrice:
                                                //                 newChildPrice,
                                                //             isCustomPrice: true,
                                                //         }
                                                //     )
                                                // );
                                            }}
                                            className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                        />
                                    )}
                                    <div className="text-blue-600 text-sm font-semibold mt-1">
                                        Final:{" "}
                                        {(
                                            excursion?.perPersonChildPrice ?? 0
                                        ).toFixed(2)}{" "}
                                        AED
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

const ExcursionTypeSelect = ({
    excursion,
    globalExcursion,
    dispatch,
    onTransferChange,
    setEdit,
    isTicket = false,
    disableAll,
}) => {
    const handleChange = (e) => {
        const value = e.target.value;
        dispatch(
            changeExcursionType({
                _id: excursion?.excursionId,
                value,
            }),
        );
        setEdit(false);
        onTransferChange(excursion?.excursionId, value);
    };

    const excursionType = excursion?.excursionType || "";

    const sharedOption =
        (isTicket
            ? globalExcursion?.sicWithTicket?.adultPrice
            : globalExcursion?.sicPrice?.price) ||
        (excursionType === "transfer" && excursion.isCustomPrice) ||
        isTicket;

    const privateOption = isTicket
        ? globalExcursion?.privateTransferTicket?.vehicleType?.length > 0
        : globalExcursion?.privateTransfer?.vehicleType?.length > 0;

    const validOptions = [
        isTicket && "ticket",
        sharedOption && "shared",
        privateOption && "private",
    ].filter(Boolean);

    const currentValue = excursion?.value?.toLowerCase() || "";
    const selectValue = validOptions.includes(currentValue)
        ? currentValue
        : validOptions[0] || "";

    return (
        <select
            disabled={disableAll}
            className="w-full"
            value={selectValue}
            onChange={handleChange}
        >
            <option value="" hidden>
                Select Type
            </option>

            {isTicket && <option value="ticket">Ticket Only</option>}
            {sharedOption && <option value="shared">Shared</option>}
            {privateOption && <option value="private">Private</option>}
        </select>
    );
};

const VehicleTypeList = ({
    globalVehicleData,
    excursion,
    dispatch,
    isLoading,
    disableAll,
}) => {
    if (isLoading) return <Loader />;

    const vehicles = globalVehicleData?.vehicleType || [];

    return (
        <div className="grid grid-cols-2 gap-[1.5em] w-full">
            {vehicles.map((vehTY) => {
                const vehicleId = vehTY?.vehicle?._id;
                const selectedVehicle = excursion?.vehicleType?.find(
                    (vt) => vt?.vehicle?.toString() === vehicleId?.toString(),
                );

                return (
                    <div key={vehicleId}>
                        {/* VEHICLE CHECKBOX */}
                        <div className="flex items-center gap-[10px]">
                            <input
                                type="checkbox"
                                className="w-[16px] h-[16px]"
                                checked={!!selectedVehicle}
                                onChange={() => {
                                    dispatch(
                                        changeExcursionTransferData({
                                            name1: "vehicleType",
                                            value: vehicleId,
                                            _id: excursion?.excursionId,
                                            name2: "vehicle",
                                            vehicleId,
                                            price:
                                                vehicles.find(
                                                    (vt) =>
                                                        vt?.vehicle?._id?.toString() ===
                                                        vehicleId?.toString(),
                                                )?.price || 0,
                                        }),
                                    );
                                }}
                            />
                            <label className="mb-0">
                                {vehTY?.vehicle?.name}
                            </label>
                        </div>

                        {/* COUNT SELECT */}
                        {selectedVehicle && (
                            <select
                                type="number"
                                disabled={disableAll}
                                className="w-full mt-3"
                                value={selectedVehicle.count || ""}
                                onChange={(e) => {
                                    dispatch(
                                        changeExcursionTransferData({
                                            name1: "vehicleType",
                                            name2: "count",
                                            value: e.target.value,
                                            _id: excursion?.excursionId,
                                            vehicleId,
                                            price: vehTY?.price,
                                        }),
                                    );
                                }}
                            >
                                {Array.from({ length: 10 }, (_, i) => (
                                    <option key={i} value={i + 1}>
                                        {i + 1}
                                    </option>
                                ))}
                            </select>
                        )}

                        {/* CUSTOM PRICE INPUT */}
                        {excursion?.isCustomPrice && selectedVehicle && (
                            <div className="flex items-center gap-2 mt-2">
                                <span className="text-sm w-16">Transfer:</span>
                                <input
                                    type="text"
                                    inputMode="decimal"
                                    value={selectedVehicle?.price ?? ""}
                                    onChange={(e) => {
                                        dispatch(
                                            changeExcursionTransferData({
                                                name1: "vehicleType",
                                                name2: "price",
                                                value:
                                                    parseFloat(
                                                        e.target.value,
                                                    ) || 0,
                                                _id: excursion?.excursionId,
                                                vehicleId,
                                            }),
                                        );
                                    }}
                                    className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
