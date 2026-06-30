import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import axios from "../../axios";
import { BtnLoader, SelectDropdown } from "../../components";
import { useImageChange } from "../../hooks";
import { config } from "../../constants";
import moment from "moment";
import { BiEdit } from "react-icons/bi";
import CreateOrderMarkupModal from "../../features/Attractions/components/CreateOrderMarkupModal";
import { FaMinus, FaPlus } from "react-icons/fa";

export default function CreateAttractionOrder() {
    const [data, setData] = useState({
        attractionId: "",
        activityId: "",
        resellerId: "",
        date: new Date() || "",
        adultsCount: 1,
        childrenCount: 0,
        infantCount: 0,
        value: "",
        agentReferenceNumber: "",
        name: "",
        phoneNumber: "",
        phoneCode: "",
        country: "",
        email: "",
        hoursCount: 1,
        selectedSlot: {},
        selectedReseller: {},
    });
    const [totalAmount, setTotalAmount] = useState({
        calculatedChildPrice: "",
        calculatedAdultPrice: "",
        calcluatedTotalPrice: "",
        totalPvtTransferPrice: "",
    });
    const { countries } = useSelector((state) => state.general);
    const [wallet, setWallet] = useState("");
    const [isModal, setIsModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [attractions, setAttractions] = useState([]);
    const [activities, setActivities] = useState([]);
    const [resellers, setResellers] = useState([]);
    const [timeSlots, setTimeSlots] = useState([]);
    const [selectedActivity, setSelectedActivity] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();
    const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    const [load, setLoad] = useState(false);
    const [price, setPrice] = useState({});
    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleTransferChange = (e) => {
        const findPrice = selectedActivity?.pricing?.find(
            (price) => price.transferType === e.target.value
        );

        setPrice(findPrice);
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const updateTransferCount = (e, transferId, action, index) => {
        e.preventDefault();
        setActivities((prev) => {
            const matchingTransferIndex = price.privateTransfers.findIndex(
                (pvt) =>
                    pvt?.pvtTransferId?.toString() === transferId?.toString()
            );

            if (matchingTransferIndex !== -1) {
                setPrice((prevPricing) => {
                    const updatedPrivateTransfers = [
                        ...prevPricing.privateTransfers,
                    ];
                    const transferPrice =
                        updatedPrivateTransfers[matchingTransferIndex].price;

                    if (action === "increment") {
                        updatedPrivateTransfers[
                            matchingTransferIndex
                        ].count += 1;
                        return {
                            ...prevPricing,
                            privateTransfers: updatedPrivateTransfers,
                            totalPrice:
                                prevPricing.totalPrice +
                                transferPrice * data?.hoursCount,
                        };
                    } else if (
                        action === "decrement" &&
                        updatedPrivateTransfers[matchingTransferIndex].count > 0
                    ) {
                        updatedPrivateTransfers[
                            matchingTransferIndex
                        ].count -= 1;
                        return {
                            ...prevPricing,
                            privateTransfers: updatedPrivateTransfers,
                            totalPrice:
                                prevPricing.totalPrice -
                                transferPrice * data?.hoursCount,
                        };
                    }

                    return prevPricing;
                });
            }
        });
    };

    const fetchWallet = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/wallets/b2b/single/${data.resellerId}`,

                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setWallet(response.data);

            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchWallet();
    }, [data.resellerId]);

    const handleSingleChange = ({ name, value }) => {
        try {
            if (name === "attractionId") {
                setData((prev) => {
                    return {
                        adultsCount: prev.adultsCount,
                        childrenCount: prev.childrenCount,
                        infantCount: prev.infantCount,
                        date: prev.date,
                        hoursCount: prev.hoursCount,
                    };
                });
            }

            if (name === "activityId" || name === "resellerId") {
                setData((prev) => {
                    return {
                        attractionId: data?.attractionId,
                        activityId: data?.activityId,
                        resellerId: data?.resellerId,
                        adultsCount: prev.adultsCount,
                        childrenCount: prev.childrenCount,
                        infantCount: prev.infantCount,
                        date: prev.date,
                        hoursCount: prev.hoursCount,
                    };
                });
            }

            if (name === "selectedSlot") {
                let selectedDetails = timeSlots.find((timeSlot) => {
                    return timeSlot.EventID.toString() === value.toString(); // Added a return statement here
                });

                setData((prev) => {
                    return {
                        ...prev,
                        ["selectedSlot"]: selectedDetails,
                    };
                });
            } else {
                setData((prev) => {
                    return {
                        ...prev,
                        [name]: value,
                    };
                });
            }
        } catch (err) {}
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const formData = {
                name: data.name,
                phoneNumber: data.phoneNumber,
                country: data.country,
                email: data.email,
                agentReferenceNumber: data.agentReferenceNumber,
                paymentMethod: "wallet",
                resellerId: data.resellerId,
                selectedActivities: [
                    {
                        activity: data.activityId,
                        date: data.date,
                        adultsCount: data?.adultsCount,
                        childrenCount: data?.childrenCount
                            ? data?.childrenCount
                            : 0,
                        hoursCount: data?.hoursCount ? data?.hoursCount : "",
                        infantCount: data.infantCount ? data.infantCount : 0,
                        transferType: data.value,
                        privateTransfers: price?.privateTransfers
                            ?.filter((pvt) => pvt?.count > 0) // Correct filter condition
                            ?.map((pvt) => {
                                return {
                                    vehicleId: pvt?.pvtTransferId,
                                    count: pvt?.count,
                                };
                            }),

                        slot: {
                            EventID: data?.selectedSlot?.EventID,
                            EventName: data?.selectedSlot?.EventName,
                            StartDateTime: data?.selectedSlot?.StartDateTime,
                            EndDateTime: data?.selectedSlot?.EndDateTime,
                            ResourceID: data?.selectedSlot?.ResourceID,
                            Status: data?.selectedSlot?.Status,
                            AdultPrice: data?.selectedSlot?.AdultPrice,
                            ChildPrice: data?.selectedSlot?.ChildPrice,
                            Available: data?.selectedSlot?.Available,
                        },
                    },
                ],
            };

            const response = await axios.post(
                `/orders/attraction/create/${data.resellerId}`,
                formData,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const isConfirm = window.confirm("Are you sure to complete order?");
            if (isConfirm) {
                await axios.post(
                    `/orders/attraction/complete/${response.data._id}`,
                    formData,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
            }
            setIsLoading(false);
            navigate(`/order/attraction/transaction`);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchAttractions = async () => {
        try {
            const response = await axios.get(`/orders/attraction/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });
            setAttractions(response.data);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchTimeSlots = async () => {
        try {
            const response = await axios.post(
                `/orders/attraction/timeslot/${data.resellerId}`,
                {
                    productId: selectedActivity?.productId,
                    productCode: selectedActivity?.productCode,
                    timeSlotDate: data.date,
                    activityId: data.activityId,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const timeSlots = response.data.map((timeSlot) => {
                return {
                    ...timeSlot,
                    displayName: `${timeSlot.EventName}-avai(${
                        timeSlot.Available
                    })-adult(${timeSlot.AdultPrice} AED)-child(${
                        timeSlot.ChildPrice
                    } AED)-slot(${moment(timeSlot.StartDateTime).format(
                        "h:mm A"
                    )})`,
                };
            });

            setTimeSlots(timeSlots);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchActivities = async () => {
        try {
            if (data?.attractionId) {
                const response = await axios.get(
                    `/orders/attraction/activities/list/${data.attractionId}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
                setActivities(response.data);
            }
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchResellers = async () => {
        try {
            const response = await axios.get(
                `/orders/attraction/list/resellers`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setResellers(response.data);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchSingleActivity = async () => {
        try {
            if (data?.attractionId && data?.activityId && data?.resellerId) {
                const response = await axios.post(
                    `/orders/attraction/single/activity/${data.activityId}/${data.resellerId}`,
                    {
                        hourCount: data.hoursCount || 1,
                        adultCount: data.adultsCount || 1,
                        childCount: data.childrenCount || 0,
                        infantCount: data.infantCount || 0,
                        date: data.date || new Date(),
                    },
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
                setSelectedActivity(response.data);

                setPrice(response?.data?.pricing[0]);

                setData((prev) => {
                    return {
                        ...prev,
                        ["value"]: response?.data?.pricing[0]?.transferType,
                    };
                });
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAttractions();
        fetchResellers();
    }, []);

    useEffect(() => {
        if (data.attractionId) {
            fetchActivities();
            setSelectedActivity("");
            setTimeSlots("");
        }
    }, [data.attractionId]);

    useEffect(() => {
        if (
            (data.attractionId,
            data?.activityId,
            data?.resellerId,
            data?.date,
            data?.adultsCount)
        ) {
            setSelectedActivity("");
            fetchSingleActivity();
        }
    }, [
        data.attractionId,
        data?.activityId,
        data?.resellerId,
        data?.date,
        data?.infantCount,
        data?.adultsCount,
        data?.childrenCount,
        data?.hoursCount,
        load,
    ]);

    useEffect(() => {
        if (
            selectedActivity &&
            selectedActivity?.attraction?.connectedApi ===
                "63f0a47b479d4a0376fe12f4" &&
            data?.date
        )
            fetchTimeSlots();
    }, [data.date]);

    console.log(price, "price");

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Create Attraction Order
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/order" className="text-textColor">
                        Orders{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Attraction</span>
                </div>
            </div>
            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    <form action="" onSubmit={handleSubmit} className="">
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label htmlFor=""> Attractions</label>
                                <div className="">
                                    <SelectDropdown
                                        data={attractions || []}
                                        setData={setAttractions}
                                        displayName={"title"}
                                        selectedData={data.attractionId}
                                        setSelectedData={(value) =>
                                            handleSingleChange({
                                                name: "attractionId",
                                                value: value,
                                            })
                                        }
                                        valueName={"_id"}
                                        randomIndex={"title"}
                                        disabled={false}
                                        addNewButton={false}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="">Activites</label>
                                <div className="">
                                    <SelectDropdown
                                        data={activities || []}
                                        setData={setActivities}
                                        displayName={"name"}
                                        selectedData={data.activityId}
                                        setSelectedData={(value) =>
                                            handleSingleChange({
                                                name: "activityId",
                                                value: value,
                                            })
                                        }
                                        valueName={"_id"}
                                        randomIndex={"name"}
                                        disabled={false}
                                        addNewButton={false}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor=""> Reseller</label>
                                <div className="">
                                    <SelectDropdown
                                        data={resellers || []}
                                        setData={setResellers}
                                        displayName={"companyName"}
                                        selectedData={data.resellerId}
                                        setSelectedData={(value) =>
                                            handleSingleChange({
                                                name: "resellerId",
                                                value: value,
                                            })
                                        }
                                        valueName={"_id"}
                                        randomIndex={"companyName"}
                                        disabled={false}
                                        addNewButton={false}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor=""> Date</label>
                                <input
                                    type="date"
                                    placeholder="Enter ICAO code"
                                    name="date"
                                    value={data.date || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="">Adult Count </label>{" "}
                                    <input
                                        type="number"
                                        name="adultsCount"
                                        value={data.adultsCount || 0}
                                        onChange={handleChange}
                                        id=""
                                        required
                                        className="capitalize"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">Children Count </label>{" "}
                                    <input
                                        type="number"
                                        name="childrenCount"
                                        value={data.childrenCount || 0}
                                        onChange={handleChange}
                                        id=""
                                        className="capitalize"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">Infant Count </label>
                                    <input
                                        type="number"
                                        name="infantCount"
                                        value={data.infantCount || 0}
                                        onChange={handleChange}
                                        id=""
                                        className="capitalize"
                                    />
                                </div>
                            </div>
                            {selectedActivity.base === "hourly" && (
                                <div>
                                    <label htmlFor="">Hour Count </label>
                                    <select
                                        name="hoursCount"
                                        value={data.hoursCount || ""}
                                        onChange={handleChange}
                                        id=""
                                        className="capitalize"
                                    >
                                        <option value="" hidden>
                                            Select Number
                                        </option>
                                        {numbers?.map((number, index) => {
                                            return (
                                                <option
                                                    value={number}
                                                    key={index}
                                                    className="capitalize"
                                                >
                                                    {number}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                            )}
                            {selectedActivity?.attraction?.connectedApi ===
                                "63f0a47b479d4a0376fe12f4" && (
                                <div>
                                    <label htmlFor=""> Time Slot</label>
                                    <div className="">
                                        <SelectDropdown
                                            data={timeSlots}
                                            setData={setTimeSlots}
                                            displayName={"displayName"}
                                            selectedData={
                                                data?.selectedSlot?.EventID
                                            }
                                            setSelectedData={(value) =>
                                                handleSingleChange({
                                                    name: "selectedSlot",
                                                    value: value,
                                                })
                                            }
                                            valueName={"EventID"}
                                            randomIndex={"EventID"}
                                            disabled={false}
                                            addNewButton={false}
                                        />
                                    </div>
                                </div>
                            )}

                            {selectedActivity &&
                                selectedActivity?.pricing?.length > 0 && (
                                    <div>
                                        <label htmlFor="">Transfer </label>
                                        <select
                                            name="value"
                                            value={data.value || ""}
                                            onChange={handleTransferChange}
                                            id=""
                                            required
                                            className="capitalize"
                                        >
                                            <option value="" hidden>
                                                Select Options
                                            </option>
                                            {selectedActivity?.pricing?.map(
                                                (price) => {
                                                    return (
                                                        <option
                                                            value={
                                                                price?.transferType
                                                            }
                                                        >
                                                            {
                                                                price?.transferType
                                                            }
                                                        </option>
                                                    );
                                                }
                                            )}
                                        </select>
                                    </div>
                                )}
                        </div>

                        <div className="bg-white py-4 rounded-lg ">
                            {price?.privateTransfers?.length > 0 && (
                                <>
                                    <h2 className="text-md font-semibold py-4">
                                        Transfer Details
                                    </h2>
                                    <div className="grid grid-cols-3 px-5 gap-2">
                                        {price.privateTransfers.map(
                                            (transfer, index) => (
                                                <div
                                                    key={transfer._id}
                                                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all"
                                                >
                                                    {/* Transfer Name */}
                                                    <span className="text-sm font-medium">
                                                        {transfer.name}
                                                    </span>

                                                    {/* Counter buttons */}
                                                    <div className="flex items-center space-x-2">
                                                        <button
                                                            onClick={(e) =>
                                                                updateTransferCount(
                                                                    e,
                                                                    transfer.pvtTransferId,
                                                                    "increment",
                                                                    index
                                                                )
                                                            }
                                                            className="bg-green-500 text-white h-8 w-8 p-2 flex items-center justify-center rounded-full hover:bg-green-600 transition-all"
                                                            aria-label="Increase count"
                                                        >
                                                            <FaPlus />
                                                        </button>
                                                        <span className="text-sm font-medium">
                                                            {transfer.count}
                                                        </span>
                                                        <button
                                                            onClick={(e) =>
                                                                updateTransferCount(
                                                                    e,
                                                                    transfer.pvtTransferId,
                                                                    "decrement",
                                                                    index
                                                                )
                                                            }
                                                            className="bg-red-500 text-white p-2 h-8 w-8 p-2 flex items-center rounded-full hover:bg-red-600 transition-all"
                                                            aria-label="Decrease count"
                                                        >
                                                            <FaMinus />
                                                        </button>
                                                    </div>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </>
                            )}
                        </div>

                        {selectedActivity &&
                            data?.attractionId &&
                            data?.activityId &&
                            data?.resellerId &&
                            data?.date &&
                            data?.value &&
                            data?.adultsCount > 0 && (
                                <>
                                    <div className="w-full h-[40px] bg-blue-900 mt-10 flex items-center">
                                        <h2 className="text-white p-5">
                                            Order Details
                                        </h2>
                                    </div>

                                    <div className="flex items-top gap-2 ">
                                        <div>
                                            <div className="grid grid-cols-3 p-5 gap-2">
                                                <div>
                                                    <label htmlFor="title">
                                                        Mr/Mrs
                                                    </label>
                                                    <select
                                                        name="title"
                                                        value={data.title || ""}
                                                        onChange={handleChange}
                                                        id="title"
                                                        className="capitalize"
                                                    >
                                                        <option
                                                            value=""
                                                            hidden
                                                        ></option>
                                                        <option value="mr">
                                                            Mr
                                                        </option>
                                                        <option value="mrs">
                                                            Mrs
                                                        </option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label htmlFor="">
                                                        Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter  name"
                                                        name="name"
                                                        value={data.name || ""}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>{" "}
                                                <div>
                                                    <label htmlFor="">
                                                        Email
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter email"
                                                        name="email"
                                                        value={data.email || ""}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>{" "}
                                                <div>
                                                    <label htmlFor="">
                                                        Nationality
                                                    </label>
                                                    <select
                                                        name="country"
                                                        value={
                                                            data.country || ""
                                                        }
                                                        onChange={handleChange}
                                                        id="country"
                                                        className="capitalize"
                                                    >
                                                        <option
                                                            value=""
                                                            hidden
                                                        ></option>
                                                        {countries.map(
                                                            (
                                                                country,
                                                                index
                                                            ) => {
                                                                return (
                                                                    <option
                                                                        value={
                                                                            country?._id
                                                                        }
                                                                    >
                                                                        {
                                                                            country.isocode
                                                                        }
                                                                    </option>
                                                                );
                                                            }
                                                        )}
                                                    </select>
                                                </div>{" "}
                                                <div>
                                                    <label htmlFor="">
                                                        Phone Code
                                                    </label>
                                                    <select
                                                        name="phoneCode"
                                                        value={
                                                            data.phoneCode || ""
                                                        }
                                                        onChange={handleChange}
                                                        id="country"
                                                        className="capitalize"
                                                    >
                                                        <option
                                                            value=""
                                                            hidden
                                                        ></option>
                                                        {countries.map(
                                                            (
                                                                country,
                                                                index
                                                            ) => {
                                                                return (
                                                                    <option
                                                                        value={
                                                                            country.phonecode
                                                                        }
                                                                    >
                                                                        {
                                                                            country.phonecode
                                                                        }
                                                                    </option>
                                                                );
                                                            }
                                                        )}
                                                    </select>
                                                </div>{" "}
                                                <div>
                                                    <label htmlFor="">
                                                        Phone Number
                                                    </label>
                                                    <input
                                                        type="number"
                                                        placeholder="Enter phoneNumber"
                                                        name="phoneNumber"
                                                        value={
                                                            data.phoneNumber ||
                                                            ""
                                                        }
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>{" "}
                                                <div>
                                                    <label htmlFor="">
                                                        Agent Reference Number
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter Agent Reference Numbe"
                                                        name="agentReferenceNumber"
                                                        value={
                                                            data.agentReferenceNumber ||
                                                            ""
                                                        }
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>{" "}
                                            </div>
                                        </div>

                                        <div className="p-8 flex justify-center items-center">
                                            <div class="max-w-sm rounded overflow-hidden shadow-lg">
                                                <img
                                                    class="w-full"
                                                    src={
                                                        selectedActivity
                                                            ?.attraction
                                                            ?.images[0]
                                                            ? config.SERVER_URL +
                                                              selectedActivity
                                                                  ?.attraction
                                                                  ?.images[0]
                                                            : selectedActivity
                                                                  ?.attraction
                                                                  ?.images[0]
                                                    }
                                                    alt="Sunset in the mountains"
                                                />
                                                <div class="px-6 py-4 w-full">
                                                    <div class="font-bold text-xl mb-2 flex items-center gap-2">
                                                        {selectedActivity?.name}
                                                        <span
                                                            className="text-green-400"
                                                            onClick={(e) => {
                                                                setIsModal(
                                                                    true
                                                                );
                                                            }}
                                                        >
                                                            <BiEdit />
                                                        </span>
                                                    </div>
                                                    <div class="font-bold text-md mb-2 text-gray-500">
                                                        {
                                                            selectedActivity
                                                                ?.attraction
                                                                ?.title
                                                        }
                                                    </div>
                                                    <div class="font-bold text-md mb-2 ">
                                                        {
                                                            selectedActivity?.activityType
                                                        }{" "}
                                                        <span className="text-green-400">
                                                            {" "}
                                                            ( {data?.value})
                                                        </span>
                                                    </div>
                                                    <div>
                                                        Account Balance :{" "}
                                                        {wallet?.balance.toFixed(
                                                            2
                                                        )}{" "}
                                                        AED
                                                    </div>
                                                    <div class="font-bold text-md mb-2 text-gray-400"></div>
                                                    <table className="min-w-full table-auto text-gray-700 text-base">
                                                        <thead>
                                                            <tr className="border-b">
                                                                <th className="text-left font-bold text-sm px-4 py-2">
                                                                    Ticket For
                                                                </th>
                                                                <th className="text-left font-bold text-sm px-4 py-2">
                                                                    Count
                                                                </th>
                                                                {selectedActivity.base ===
                                                                    "hourly" && (
                                                                    <th className="text-left font-bold text-sm px-4 py-2">
                                                                        Hours
                                                                    </th>
                                                                )}
                                                                <th className="text-left font-bold text-sm px-4 py-2">
                                                                    Price
                                                                </th>
                                                                <th className="text-left font-bold text-sm px-4 py-2">
                                                                    Total
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {data?.adultsCount >
                                                                0 && (
                                                                <tr className="border-b">
                                                                    <td className="px-4 py-2 text-sm">
                                                                        Adult
                                                                    </td>
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            data?.adultsCount
                                                                        }
                                                                    </td>
                                                                    {selectedActivity.base ===
                                                                        "hourly" && (
                                                                        <td className="px-4 py-2 text-sm">
                                                                            {
                                                                                data?.hoursCount
                                                                            }
                                                                        </td>
                                                                    )}
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.adultPrice
                                                                        }
                                                                    </td>
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.totalAdultPrice
                                                                        }
                                                                    </td>
                                                                </tr>
                                                            )}
                                                            {data?.childrenCount >
                                                                0 && (
                                                                <tr className="border-b">
                                                                    <td className="px-4 py-2 text-sm">
                                                                        Child
                                                                    </td>
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            data?.childrenCount
                                                                        }
                                                                    </td>
                                                                    {selectedActivity.base ===
                                                                        "hourly" && (
                                                                        <td className="px-4 py-2 text-sm">
                                                                            {
                                                                                data?.hoursCount
                                                                            }
                                                                        </td>
                                                                    )}
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.childPrice
                                                                        }
                                                                    </td>
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.totalChildPrice
                                                                        }
                                                                    </td>
                                                                </tr>
                                                            )}
                                                            {data?.value ===
                                                                "shared" && (
                                                                <tr className="border-b">
                                                                    <td className="px-4 py-2 text-sm">
                                                                        Shared
                                                                    </td>
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.totalPax
                                                                        }
                                                                    </td>
                                                                    {selectedActivity.base ===
                                                                        "hourly" && (
                                                                        <td className="px-4 py-2 text-sm">
                                                                            {
                                                                                data?.hoursCount
                                                                            }
                                                                        </td>
                                                                    )}
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.sharedTransferPrice
                                                                        }
                                                                    </td>
                                                                    <td className="px-4 py-2 text-sm">
                                                                        {
                                                                            price?.totalSharedPrice
                                                                        }
                                                                    </td>
                                                                </tr>
                                                            )}
                                                            {data?.value ===
                                                                "private" &&
                                                                price.privateTransfers?.map(
                                                                    (trans) => (
                                                                        <tr
                                                                            key={
                                                                                trans.pvtTransferId
                                                                            }
                                                                            className="border-b"
                                                                        >
                                                                            <td className="px-4 py-2 text-sm">
                                                                                {
                                                                                    trans.name
                                                                                }
                                                                            </td>
                                                                            <td className="px-4 py-2 text-sm">
                                                                                {
                                                                                    trans.count
                                                                                }
                                                                            </td>
                                                                            {selectedActivity.base ===
                                                                                "hourly" && (
                                                                                <td className="px-4 py-2 text-sm">
                                                                                    {
                                                                                        data?.hoursCount
                                                                                    }
                                                                                </td>
                                                                            )}
                                                                            <td className="px-4 py-2 text-sm">
                                                                                {
                                                                                    trans?.price
                                                                                }
                                                                            </td>
                                                                            <td className="px-4 py-2 text-sm">
                                                                                {trans?.price *
                                                                                    data?.hoursCount *
                                                                                    trans.count}
                                                                            </td>
                                                                        </tr>
                                                                    )
                                                                )}
                                                            <tr
                                                                // key={
                                                                //     trans.pvtTransferId
                                                                // }
                                                                className="border-b"
                                                            >
                                                                <td className="px-4 py-2 text-sm">
                                                                    Total
                                                                </td>
                                                                <td className="px-4 py-2 text-sm"></td>
                                                                <td className="px-4 py-2 text-sm"></td>

                                                                <td className="px-4 py-2 text-sm"></td>
                                                                <td className="px-4 py-2 text-sm">
                                                                    {
                                                                        price.totalPrice
                                                                    }
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                // key={
                                                                //     trans.pvtTransferId
                                                                // }
                                                                className="border-b"
                                                            >
                                                                <td className="px-4 py-2 text-sm">
                                                                    Vat
                                                                </td>
                                                                <td className="px-4 py-2 text-sm"></td>
                                                                <td className="px-4 py-2 text-sm"></td>

                                                                <td className="px-4 py-2 text-sm"></td>
                                                                <td className="px-4 py-2 text-sm">
                                                                    {/* {trans?.price *
                                                                        data?.hoursCount *
                                                                        trans.count} */}
                                                                    {
                                                                        selectedActivity?.vat
                                                                    }
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>

                                                    <div className="flex justify-end text-md">
                                                        {Number(
                                                            price.totalPrice
                                                        ) +
                                                            Number(
                                                                price.totalPrice
                                                            ) *
                                                                (Number(
                                                                    selectedActivity?.vat
                                                                ) /
                                                                    100)}
                                                    </div>
                                                </div>
                                                <div class="px-6 pb-2">
                                                    <div className="mt-4 flex items-center justify-end gap-[12px]">
                                                        <button className="w-[120px] rounded rounded-md">
                                                            {isLoading ? (
                                                                <BtnLoader />
                                                            ) : (
                                                                "Order"
                                                            )}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                    </form>
                </div>
            </div>
            {isModal && (
                <CreateOrderMarkupModal
                    selectedActivity={selectedActivity}
                    resellerId={data.resellerId}
                    setIsModal={setIsModal}
                    setLoad={setLoad}
                />
            )}
        </div>
    );
}
