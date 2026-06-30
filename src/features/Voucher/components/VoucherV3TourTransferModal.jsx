import React, { useEffect, useRef, useState } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { useHandleClickOutside } from "../../../hooks";
import axios from "../../../axios";
import { BtnLoader } from "../../../components";
import moment from "moment";

export default function VoucherV3TourTransferModal({
    setIsTransferModalOpen,
    initialData,
    setSchedules,
    voucherId,
    tourId,
    pickupDateTime,
    returnDateTime,
    utcOffset,
}) {
    const { driverId } = useParams();

    const [tour, setTour] = useState("");
    const [pickupTime, setPickupTime] = useState(
        (pickupDateTime &&
            moment(pickupDateTime).utcOffset(utcOffset).format("HH:mm")) ||
            "",
    );

    const [returnTime, setReturnTime] = useState(
        (returnDateTime &&
            moment(returnDateTime).utcOffset(utcOffset).format("HH:mm")) ||
            "",
    );

    const getSingleTourDetailsWithTransfers = async () => {
        try {
            const response = await axios.get(
                `/v2/vouchers/${voucherId}/tours/${tourId}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setTour(response?.data?.tour);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getSingleTourDetailsWithTransfers();
    }, []);

    const [data, setData] = useState({
        pickupVehicleType: "",
        pickupVehicle: "",
        pickupDriver: driverId,
        pickupBufferTime: 60,
        returnBufferTime: 60,
        transferType: "pickup-drop",
        vehicleSource: "in-house",
        returnVehicleType: "",
        returnVehicle: "",
        returnDriver: driverId,
        duration: 1,
        returnTime: returnDateTime,
        pickupTime: pickupDateTime,
        type: "tour",
    });

    console.log(data);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const { jwtToken } = useSelector((state) => state.admin);
    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => setIsTransferModalOpen(false));

    const getUpdatedDate = (originalDate, updatedTime, name) => {
        const updatedDate = moment(originalDate)
            .utcOffset(utcOffset) // Apply the original offset
            .set({
                hour: parseInt(updatedTime.split(":")[0]),
                minute: parseInt(updatedTime.split(":")[1]),
            })
            .utcOffset(utcOffset, true) // Keep the offset fixed while setting the time
            .utcOffset(0) // Convert back to UTC
            .toISOString();
        console.log(updatedDate, utcOffset, "JHH");

        setData((prev) => {
            return { ...prev, [name]: updatedDate };
        });
    };
    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const response = await axios.post(
                `/v2/vouchers/tours/transfers/add`,
                {
                    ...data,
                    voucherId,
                    tourId,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setSchedules((prev) => {
                return [...prev, ...response.data];
            });
            setIsTransferModalOpen(false);

            setIsLoading(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "something went wrong, try again",
            );
            setIsLoading(false);
        }
    };

    const filteredPickupVehicles = data.pickupVehicleType
        ? initialData?.vehicles?.filter((item) => {
              return item?.vehicleType === data.pickupVehicleType;
          })
        : initialData?.vehicles;
    const filteredReturnVehicles = data.returnVehicleType
        ? initialData?.vehicles?.filter((item) => {
              return item?.vehicleType === data.returnVehicleType;
          })
        : initialData?.vehicles;

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[800px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium">Vehicle & Driver</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsTransferModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form onSubmit={handleSubmit}>
                        {(!data.pickupVehicleType &&
                            !data.returnVehicleType &&
                            tour?.qtnTransfers?.length && (
                                <>
                                    <div>
                                        {tour?.qtnTransfers?.length > 0 && (
                                            <div className="mt-2 flex items-center gap-2">
                                                <span className="text-sm">
                                                    Selected Qtn Transfers
                                                </span>
                                                {tour?.qtnTransfers?.map(
                                                    (transfer, index) => {
                                                        return (
                                                            <div
                                                                key={index}
                                                                className="bg-gray-300 rounded-full text-sm px-2 py-1 cursor-pointer"
                                                                onClick={() => {
                                                                    setData(
                                                                        (
                                                                            prev,
                                                                        ) => {
                                                                            return {
                                                                                ...prev,
                                                                                ["pickupVehicleType"]:
                                                                                    transfer
                                                                                        ?.vehicleType
                                                                                        ?._id,
                                                                                ["returnVehicleType"]:
                                                                                    transfer
                                                                                        ?.vehicleType
                                                                                        ?._id,
                                                                            };
                                                                        },
                                                                    );
                                                                }}
                                                            >
                                                                +{" "}
                                                                {
                                                                    transfer
                                                                        ?.vehicleType
                                                                        ?.name
                                                                }{" "}
                                                                (
                                                                {
                                                                    transfer?.count
                                                                }
                                                                )
                                                            </div>
                                                        );
                                                    },
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <br />
                                </>
                            )) || <></>}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="">Type</label>
                                <select
                                    id=""
                                    name="type"
                                    value={data?.type || ""}
                                    onChange={handleChange}
                                >
                                    <option value="" hidden>
                                        Select Type
                                    </option>
                                    <option value="tour">Tour</option>
                                    <option value="custom-tour">
                                        Custom Tour
                                    </option>{" "}
                                    <option value="break-time">
                                        Break Time
                                    </option>{" "}
                                    <option value="free-time">Free Time</option>
                                </select>
                            </div>
                            {(data.type === "tour" ||
                                data.type === "custom-tour" ||
                                data.type === "break-time") && (
                                <>
                                    {data.type !== "break-time" && (
                                        <div>
                                            <label htmlFor="">
                                                Transfer Type
                                            </label>
                                            <select
                                                id=""
                                                name="transferType"
                                                value={data?.transferType || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="" hidden>
                                                    Select Transfer Type
                                                </option>
                                                <option value="pickup-drop">
                                                    Pickup & Drop
                                                </option>
                                                <option value="disposal">
                                                    Disposal
                                                </option>
                                            </select>
                                        </div>
                                    )}
                                    <div>
                                        <label htmlFor="">
                                            Pickup Vehicle Type
                                        </label>
                                        <select
                                            id=""
                                            name="pickupVehicleType"
                                            value={
                                                data?.pickupVehicleType || ""
                                            }
                                            onChange={handleChange}
                                        >
                                            <option value="" hidden>
                                                Select Pickup Vehicle Type
                                            </option>
                                            {initialData?.vehicleTypes?.map(
                                                (item, index) => {
                                                    return (
                                                        <option
                                                            value={item?._id}
                                                            key={index}
                                                        >
                                                            {item?.name}
                                                        </option>
                                                    );
                                                },
                                            )}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="">Pickup Vehicle</label>
                                        <select
                                            id=""
                                            name="pickupVehicle"
                                            value={data?.pickupVehicle || ""}
                                            onChange={handleChange}
                                        >
                                            <option value="" hidden>
                                                Select Pickup Vehicle
                                            </option>
                                            {filteredPickupVehicles?.map(
                                                (item, index) => {
                                                    return (
                                                        <option
                                                            value={item?._id}
                                                            key={index}
                                                        >
                                                            {
                                                                item
                                                                    ?.vehicleModel
                                                                    ?.modelName
                                                            }{" "}
                                                            (
                                                            {
                                                                item
                                                                    ?.vehicleTrim
                                                                    ?.trimName
                                                            }
                                                            ) -{" "}
                                                            {
                                                                item?.registrationNumber
                                                            }
                                                        </option>
                                                    );
                                                },
                                            )}
                                        </select>
                                    </div>
                                </>
                            )}
                            {/* <div>
                                <label htmlFor="">Pickup Driver</label>
                                <select
                                    id=""
                                    name="pickupDriver"
                                    value={data?.pickupDriver || ""}
                                    onChange={handleChange}
                                >
                                    <option value="" hidden>
                                        Select Pickup Driver
                                    </option>
                                    {initialData?.drivers?.map(
                                        (item, index) => {
                                            return (
                                                <option
                                                    value={item?._id}
                                                    key={index}
                                                >
                                                    {item?.driverName}
                                                </option>
                                            );
                                        }
                                    )}
                                </select>
                            </div> */}
                            <div>
                                <label htmlFor="">Pickup Time</label>
                                <input
                                    type="text"
                                    name="pickupTime"
                                    value={pickupTime}
                                    onChange={(e) => {
                                        setPickupTime(e.target.value);
                                        getUpdatedDate(
                                            pickupDateTime,
                                            e.target.value,
                                            e.target.name,
                                        );
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">
                                    Pickup Buffer Time (Minutes)
                                </label>
                                <input
                                    type="number"
                                    name="pickupBufferTime"
                                    value={data.pickupBufferTime || ""}
                                    onChange={handleChange}
                                />
                            </div>

                            {data.transferType === "pickup-drop" &&
                                (data.type === "tour" ||
                                    data.type === "custom-tour") && (
                                    <>
                                        <div>
                                            <label htmlFor="">
                                                Return Vehicle Type
                                            </label>
                                            <select
                                                id=""
                                                name="returnVehicleType"
                                                value={
                                                    data?.returnVehicleType ||
                                                    ""
                                                }
                                                onChange={handleChange}
                                            >
                                                <option value="" hidden>
                                                    Select Return Vehicle Type
                                                </option>
                                                {initialData?.vehicleTypes?.map(
                                                    (item, index) => {
                                                        return (
                                                            <option
                                                                value={
                                                                    item?._id
                                                                }
                                                                key={index}
                                                            >
                                                                {item?.name}
                                                            </option>
                                                        );
                                                    },
                                                )}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="">
                                                Return Vehicle
                                            </label>
                                            <select
                                                id=""
                                                name="returnVehicle"
                                                value={
                                                    data?.returnVehicle || ""
                                                }
                                                onChange={handleChange}
                                            >
                                                <option value="" hidden>
                                                    Select Return Vehicle
                                                </option>
                                                {filteredReturnVehicles?.map(
                                                    (item, index) => {
                                                        return (
                                                            <option
                                                                value={
                                                                    item?._id
                                                                }
                                                                key={index}
                                                            >
                                                                {
                                                                    item
                                                                        ?.vehicleModel
                                                                        ?.modelName
                                                                }{" "}
                                                                (
                                                                {
                                                                    item
                                                                        ?.vehicleTrim
                                                                        ?.trimName
                                                                }
                                                                ) -{" "}
                                                                {
                                                                    item?.registrationNumber
                                                                }
                                                            </option>
                                                        );
                                                    },
                                                )}
                                            </select>
                                        </div>
                                        {/* <div>
                                        <label htmlFor="">Return Driver</label>
                                        <select
                                            id=""
                                            name="returnDriver"
                                            value={data?.returnDriver || ""}
                                            onChange={handleChange}
                                        >
                                            <option value="" hidden>
                                                Select Return Driver
                                            </option>
                                            {filteredReturnVehicles?.map(
                                                (item, index) => {
                                                    return (
                                                        <option
                                                            value={item?._id}
                                                            key={index}
                                                        >
                                                            {item?.driverName}
                                                        </option>
                                                    );
                                                }
                                            )}
                                        </select>
                                    </div> */}
                                        <div>
                                            <label htmlFor="">
                                                Return Time
                                            </label>
                                            <input
                                                type="text"
                                                name="returnTime"
                                                value={returnTime}
                                                onChange={(e) => {
                                                    setReturnTime(
                                                        e.target.value,
                                                    );
                                                    getUpdatedDate(
                                                        returnDateTime,
                                                        e.target.value,
                                                        e.target.name,
                                                    );
                                                }}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="">
                                                Return Buffer Time (Minutes)
                                            </label>
                                            <input
                                                type="number"
                                                name="returnBufferTime"
                                                value={
                                                    data.returnBufferTime || ""
                                                }
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </>
                                )}
                            <div>
                                <label htmlFor="">Duration (Hours)</label>
                                <input
                                    type="number"
                                    name="duration"
                                    value={data.duration || ""}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        {error && (
                            <span className="block mt-2 text-sm text-red-500">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button className="w-[150px]" disabled={isLoading}>
                                {isLoading ? <BtnLoader /> : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
