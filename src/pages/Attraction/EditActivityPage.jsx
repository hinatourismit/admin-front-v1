import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import moment from "moment";

import {
    BtnLoader,
    PageLoader,
    RichTextEditor,
    SelectDropdown,
} from "../../components";
import axios from "../../axios";
import { ActivityPrivateTransfersSection } from "../../features/Attractions";
import AddQuotationDetails from "../../features/Attractions/components/AddQuotaionDetails";
import ActivityMarkupRow from "../../features/Attractions/components/ActivityMarkupRow";
import { MdDelete } from "react-icons/md";
import { config } from "../../constants";
import { isImageValid } from "../../utils";
import ActivityPricingTable from "../../features/Attractions/components/ActivityPricingTable";
import ActivitySharedPricingTable from "../../features/Attractions/components/ActivitySharedPricingTable";
import ActivityPrivatePricingTable from "../../features/Attractions/components/ActivityPrivatePricingTable";
import ActivityCostingTable from "../../features/Attractions/components/ActivityCostingTable";
import ActivitySharedCostingTable from "../../features/Attractions/components/ActivitySharedCostingTable";
import ActivityPrivateCostingTable from "../../features/Attractions/components/ActivityPrivateCostingTable";
import ActivityCostingTab from "../../features/Attractions/components/ActivityCostingTab";
import { toast } from "../../utils/toast";

export default function EditActivityPage() {
    const [data, setData] = useState({
        name: "",
        description: "",
        adultAgeLimit: 60,
        childAgeLimit: 8,
        infantAgeLimit: 2,
        hourlyCost: "",
        capacity: 1,
        minHour: 1,
        isVat: false,
        vat: "",
        base: "person",
        isSharedTransferAvailable: false,
        sharedTransferPrice: "",
        sharedTransferCost: "",
        activityType: "normal",
        isPrivateTransferAvailable: false,
        isPromoCode: false,
        promoCode: "",
        promoAmountAdult: "",
        promoAmountChild: "",
        isB2bPromoCode: false,
        b2bPromoCode: "",
        b2bPromoAmountAdult: "",
        b2bPromoAmountChild: "",
        images: [],
        termsAndConditions: "",
        inculsionsAndExclusions: "",
        overview: "",
        skuNo: "",
        isGovtCharge: false,
        govtCharge: 0,
        isInclusive: false,
        isReference: false,
        productId: " ",
        productCode: "",
        isTimeSlot: false,
        infantFree: false,
        childFree: false,
    });
    const [ticketPricing, setTicketPricing] = useState([]);
    const [sharedTransferPricing, setSharedTransferPricing] = useState([]);
    const [privateTransferPricing, setPrivateTransferPricing] = useState([]);
    const [section, setSection] = useState("activity");
    const [markupUpdate, setMarkupUpdate] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [attraction, setAttraction] = useState({});
    const [profiles, setProfiles] = useState([]);
    const [externalActivities, setExternlaActivities] = useState([]);

    // Timeslot state
    const [timeSlots, setTimeSlots] = useState([]);
    const [initialTimeSlots, setInitialTimeSlots] = useState([]);
    const [newFromTime, setNewFromTime] = useState("");
    const [newToTime, setNewToTime] = useState("");
    const [timeSlotError, setTimeSlotError] = useState("");
    const [isTimeslotLoading, setIsTimeslotLoading] = useState(false);

    // input refs for keyboard navigation
    const fromTimeRef = useRef(null);
    const toTimeRef = useRef(null);
    const addSlotBtnRef = useRef(null);

    const handleAddTimeslot = () => {
        setTimeSlotError("");
        if (!newFromTime || !newToTime) {
            setTimeSlotError("Please fill both from and to times.");
            fromTimeRef.current && fromTimeRef.current.focus();
            return;
        }

        // convert to seconds for comparisons
        const f = newFromTime.split(":").map(Number);
        const t = newToTime.split(":").map(Number);
        const fromSec = f[0] * 3600 + f[1] * 60;
        const toSec = t[0] * 3600 + t[1] * 60;

        if (fromSec >= toSec) {
            setTimeSlotError("From time must be earlier than To time.");
            toTimeRef.current && toTimeRef.current.focus();
            return;
        }

        const newSlot = {
            fromTime: `${newFromTime}:00`,
            toTime: `${newToTime}:00`,
        };

        // duplicate check
        const exists = timeSlots.some(
            (s) =>
                s.fromTime === newSlot.fromTime && s.toTime === newSlot.toTime,
        );

        if (exists) {
            setTimeSlotError("This time pair already exists.");
            fromTimeRef.current && fromTimeRef.current.focus();
            return;
        }

        const updated = [...timeSlots, newSlot].sort((a, b) =>
            a.fromTime > b.fromTime ? 1 : -1,
        );
        setTimeSlots(updated);
        setNewFromTime("");
        setNewToTime("");

        // focus back to from time to quickly add next slot
        setTimeout(() => {
            fromTimeRef.current && fromTimeRef.current.focus();
        }, 0);
    };

    const handleUpdateTimeSlots = async () => {
        setIsTimeslotLoading(true);
        setError("");
        try {
            await axios.patch(
                `/attractions/update/activities/${activityId}/timeslots`,
                { timeSlots },
                {
                    headers: {
                        Authorization: `Bearer ${jwtToken}`,
                    },
                },
            );

            setInitialTimeSlots(timeSlots);
            setIsTimeslotLoading(false);
            toast.success("Timeslots updated successfully");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Failed to update timeslots",
            );
            setIsTimeslotLoading(false);
        }
    };

    const { id, activityId } = useParams();
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);
    const [vehicles, setVehicles] = useState([]);
    const [seasons, setSeasons] = useState([]);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    // const handleSectionChange = (e, value) => {
    //     e.preventDefault();
    //     setSection(value);
    // };

    const fetchVehicles = async () => {
        try {
            const response = await axios.get(`/transfer/veh/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setVehicles(
                response.data.map((vh) => {
                    return {
                        ...vh,
                        price: 0,
                    };
                }),
            );
        } catch (err) {
            console.log(err);
        }
    };

    const fetchSeasons = async () => {
        try {
            const response = await axios.get(`/season/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setSeasons(response.data.seasons);
        } catch (err) {}
    };

    const fetchProfiles = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/profile/get-all-profiles/${activityId}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setProfiles((prevProfile) => [
                ...prevProfile,

                ...response.data?.map((d) => {
                    return {
                        ...d,
                        adultMarkup: d?.adultMarkup?.markup || 0,
                        adultMarkupType: d?.adultMarkup?.markupType || "flat",
                        childMarkup: d?.childMarkup?.markup || 0,
                        childMarkupType: d?.childMarkup?.markupType || "flat",
                        hasTimeBasedMarkup: d?.hasTimeBasedMarkup,
                        timeSlotMarkups: d?.timeSlotMarkups || [],
                    };
                }),
            ]);

            setMarkupUpdate(
                () =>
                    response.data?.map((d) => {
                        return {
                            profileId: d._id,
                            adultMarkup: d?.adultMarkup?.markup || 0,
                            adultMarkupType:
                                d?.adultMarkup?.markupType || "flat",
                            childMarkup: d?.childMarkup?.markup || 0,
                            childMarkupType:
                                d?.childMarkup?.markupType || "flat",
                            hasTimeBasedMarkup: d?.hasTimeBasedMarkup,
                            timeSlotMarkups: d?.timeSlotMarkups || [],
                        };
                    }) || [],
            );

            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchProfiles();
        fetchSeasons();
        fetchVehicles();
    }, []);

    useEffect(() => {
        fetchActivity();
    }, []);

    const handleImageChange = (e) => {
        for (let i = 0; i < e.target?.files?.length; i++) {
            if (isImageValid(e.target.files[i])) {
                setNewImages([...newImages, e.target.files[i]]);
            } else {
                alert("Upload png, jpg, jpeg or webp");
            }
        }
    };

    const removeNewImage = (index) => {
        const filteredImages = newImages?.filter((_, ind) => {
            return ind !== index;
        });
        setNewImages(filteredImages);
    };

    const removeImage = (ind) => {
        const filteredImages = data?.images.filter((_, index) => {
            return index !== ind;
        });
        setData((prev) => {
            return { ...prev, ["images"]: filteredImages };
        });
    };

    const handleSubmit = async (e) => {
        try {
            console.log("call reached here");
            e.preventDefault();
            setIsLoading(true);
            setError("");
            const formData = new FormData();
            formData.append("attraction", id);
            formData.append("name", data?.name);
            formData.append("description", data?.description);
            formData.append("adultAgeLimit", data?.adultAgeLimit);
            formData.append("childAgeLimit", data?.childAgeLimit);
            formData.append("infantAgeLimit", data?.infantAgeLimit);
            formData.append(
                "ticketPricing",
                JSON.stringify(ticketPricing || []),
            );
            formData.append("hourlyCost", data?.hourlyCost || "");
            formData.append("capacity", data?.capacity);
            formData.append("minHour", data?.minHour);
            formData.append("isVat", data?.isVat);
            formData.append("vat", data?.vat || "");
            formData.append("base", data?.base);
            formData.append(
                "isSharedTransferAvailable",
                data?.isSharedTransferAvailable,
            );
            formData.append(
                "sharedTransferPricing",
                JSON.stringify(sharedTransferPricing || []),
            );
            formData.append("activityType", data?.activityType);
            formData.append(
                "isPrivateTransferAvailable",
                data?.isPrivateTransferAvailable,
            );
            formData.append("isPromoCode", data?.isPromoCode);
            formData.append("promoCode", data?.promoCode);
            formData.append("promoAmountAdult", data?.promoAmountAdult);
            formData.append("promoAmountChild", data?.promoAmountChild);
            formData.append("isB2bPromoCode", data?.isB2bPromoCode);
            formData.append("b2bPromoCode", data?.b2bPromoCode);
            formData.append("b2bPromoAmountAdult", data?.b2bPromoAmountAdult);
            formData.append("b2bPromoAmountChild", data?.b2bPromoAmountChild);
            formData.append("bookingType", attraction?.bookingType);
            formData.append(
                "privateTransferPricing",
                JSON.stringify(privateTransferPricing || []),
            );
            formData.append("oldImages", JSON.stringify(data?.images));

            formData.append("termsAndConditions", data?.termsAndConditions);
            formData.append(
                "inculsionsAndExclusions",
                data?.inculsionsAndExclusions,
            );
            formData.append("isGovtCharge", data?.isGovtCharge);
            formData.append("govtCharge", data?.govtCharge);
            formData.append("isInclusive", data?.isInclusive);
            formData.append("overview", data?.overview);
            formData.append("isReference", data?.isReference);
            formData.append("productCode", data?.productCode);
            formData.append("productId", data?.productId);
            formData.append("isTimeSlot", data?.isTimeSlot || false);
            formData.append("infantFree", data?.infantFree);
            formData.append("childFree", data?.childFree);

            for (let i = 0; i < newImages?.length; i++) {
                formData.append("images", newImages[i]);
            }
            await axios.patch(
                `/attractions/activities/update/${activityId}`,
                formData,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            setIsLoading(false);
            navigate(-1);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again",
            );
            setIsLoading(false);
        }
    };

    const fetchExternalACtivities = async () => {
        try {
            const response = await axios.get(
                `/attractions/external-activities/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setExternlaActivities(response.data);
        } catch (err) {}
    };

    const fetchActivity = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/activities/${activityId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );

            const {
                name,
                description,
                adultAgeLimit,
                childAgeLimit,
                infantAgeLimit,
                adultCost,
                childCost,
                infantCost,
                hourlyCost,
                isVat,
                vat,
                base,
                isSharedTransferAvailable,
                ticketPricing,
                sharedTransferPricing,
                activityType,
                isPrivateTransferAvailable,
                privateTransferPricing,
                isPromoCode,
                promoCode,
                promoAmountAdult,
                promoAmountChild,
                images,
                isB2bPromoCode,
                b2bPromoCode,
                b2bPromoAmountAdult,
                b2bPromoAmountChild,
                termsAndConditions,
                inculsionsAndExclusions,
                overview,
                skuNo,
                isInclusive,
                isGovtCharge,
                govtCharge,
                isReference,
                productId,
                productCode,
                isTimeSlot,
                capacity,
                timeSlots,
                timeSlotMarkups,
                childFree,
                infantFree,
                minHour,
            } = response.data;

            setData((prev) => ({
                ...prev,
                name,
                description,
                adultAgeLimit,
                childAgeLimit,
                infantAgeLimit: infantAgeLimit || 0,
                capacity: capacity || "",
                minHour: minHour || "",
                hourlyCost: hourlyCost || "",
                isVat: isVat || false,
                vat: vat || "",
                base:
                    base === "hourly-vehicle" && activityType !== "normal"
                        ? "person"
                        : base || "",
                isSharedTransferAvailable: isSharedTransferAvailable || false,

                activityType: activityType || "",
                isPrivateTransferAvailable: isPrivateTransferAvailable || false,
                images: images || [],
                isPromoCode: isPromoCode || false,
                promoCode,
                promoAmountAdult: promoAmountAdult || "",
                promoAmountChild: promoAmountChild || "",
                isB2bPromoCode: isB2bPromoCode || false,
                b2bPromoCode,
                b2bPromoAmountAdult: b2bPromoAmountAdult || "",
                b2bPromoAmountChild: b2bPromoAmountChild || "",
                termsAndConditions: termsAndConditions || "",
                overview: overview || "",
                inculsionsAndExclusions: inculsionsAndExclusions || "",
                skuNo: skuNo || "",
                isInclusive: isInclusive || false,
                isGovtCharge: isGovtCharge || false,
                govtCharge: govtCharge || "",
                isReference: isReference || false,
                productId: Number(productId) || "",
                productCode: Number(productCode) || "",
                isTimeSlot: isTimeSlot || false,
                childFree,
                infantFree,
            }));

            setInitialTimeSlots(timeSlots || []);
            setTimeSlots(timeSlots || []);

            setAttraction(response?.data?.attraction);

            setTicketPricing(
                Array.isArray(ticketPricing)
                    ? ticketPricing.map((ticket) => {
                          return {
                              fromDate: ticket.fromDate,
                              toDate: ticket.toDate,
                              adultPrice: ticket.adultPrice,
                              childPrice: ticket.childPrice,
                              infantPrice: ticket.infantPrice,
                          };
                      })
                    : [],
            );
            setSharedTransferPricing(
                Array.isArray(sharedTransferPricing)
                    ? sharedTransferPricing
                    : [],
            );
            setPrivateTransferPricing(privateTransferPricing || []);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchExternalACtivities();
    }, []);

    const handleSectionChange = (e, value) => {
        e.preventDefault();
        setSection(value);
    };

    const externalActivityChange = async (val) => {
        try {
            const selectedActivity = await externalActivities.find(
                (ext) => ext.productCode === val,
            );
            setData((prev) => {
                return {
                    ...prev,
                    productCode: val,
                    productId: selectedActivity.productId,
                    isTimeSlot: selectedActivity?.apiTicket || false,
                    name: selectedActivity.activityName,
                };
            });

            setTicketPricing([
                {
                    fromDate: new Date(),
                    toDate: (() => {
                        const date = new Date();
                        date.setFullYear(date.getFullYear() + 1); // Adds 1 year to the current date
                        return date;
                    })(),
                    adultPrice: selectedActivity?.adultCost || 0,
                    childPrice: selectedActivity?.childCost || 0,
                    infantPrice: 0,
                },
            ]);
        } catch (err) {
            console.log(err);
        }
    };

    console.log(attraction, "attraction");

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Edit Activity
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/attractions" className="text-textColor">
                        Attractions{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>
                        {id?.slice(0, 3)}...{id?.slice(-3)}{" "}
                    </span>
                    <span>{">"} </span>
                    <Link
                        to={`/attractions/${id}/edit`}
                        className="text-textColor"
                    >
                        Edit{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Activities</span>
                    <span>{">"} </span>
                    <span>
                        {activityId?.slice(0, 3)}...
                        {activityId?.slice(-3)}{" "}
                    </span>
                    <span>{">"} </span>
                    <span>Edit</span>
                </div>
            </div>

            {isPageLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded p-6 shadow-sm">
                        <div className="flex items-center gap-[13px] px-4 border-b border-b-dahsed">
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "activity"
                                        ? "border-b border-b-orange-500"
                                        : "")
                                }
                                onClick={(e) => {
                                    handleSectionChange(e, "activity");
                                }}
                            >
                                Activity
                            </button>{" "}
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "pricing"
                                        ? "border-b border-b-orange-500"
                                        : "")
                                }
                                onClick={(e) => {
                                    handleSectionChange(e, "pricing");
                                }}
                            >
                                Pricing
                            </button>
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "costing"
                                        ? "border-b border-b-orange-500"
                                        : "")
                                }
                                onClick={(e) => {
                                    handleSectionChange(e, "costing");
                                }}
                            >
                                Costing
                            </button>
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "markup"
                                        ? "border-b border-b-orange-500"
                                        : "")
                                }
                                onClick={(e) => {
                                    handleSectionChange(e, "markup");
                                }}
                            >
                                Markup
                            </button>
                            {data.isTimeSlot && (
                                <button
                                    className={
                                        "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                        (section === "timeslot"
                                            ? "border-b border-b-orange-500"
                                            : "")
                                    }
                                    onClick={(e) => {
                                        handleSectionChange(e, "timeslot");
                                    }}
                                >
                                    Timeslot
                                </button>
                            )}
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "quotation"
                                        ? "border-b border-b-orange-500"
                                        : "")
                                }
                                onClick={(e) => {
                                    handleSectionChange(e, "quotation");
                                }}
                            >
                                Quotation
                            </button>
                        </div>
                        <form action="" onSubmit={handleSubmit}>
                            <div
                                className={` ${
                                    section === "activity" ? "" : "hidden"
                                }`}
                            >
                                {" "}
                                {attraction?.isApiConnected === true &&
                                    attraction?.connectedApi ==
                                        "66c7344752a4f9c1fa366c12" && (
                                        <div className="grid grid-cols-3 items-end gap-5 pt-10">
                                            {" "}
                                            <div className="flex items-center gap-[10px]">
                                                <input
                                                    type="checkbox"
                                                    className="w-[16px] h-[16px]"
                                                    checked={data.isReference}
                                                    onChange={(e) =>
                                                        setData((prev) => {
                                                            return {
                                                                ...prev,
                                                                isReference:
                                                                    e.target
                                                                        .checked,
                                                            };
                                                        })
                                                    }
                                                />
                                                <label
                                                    htmlFor=""
                                                    className="mb-0"
                                                >
                                                    Is External API{" "}
                                                </label>
                                            </div>{" "}
                                            {data.isReference && (
                                                <div>
                                                    <label htmlFor="">
                                                        Activity Name *
                                                    </label>
                                                    <SelectDropdown
                                                        data={
                                                            externalActivities
                                                        }
                                                        placeholder="Select Activity"
                                                        displayName={
                                                            "activityName"
                                                        }
                                                        valueName="productCode"
                                                        selectedData={
                                                            data?.productCode
                                                        }
                                                        setSelectedData={(
                                                            val,
                                                        ) => {
                                                            externalActivityChange(
                                                                val,
                                                            );
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    )}
                                <div className="grid grid-cols-3 items-end gap-5 pt-10">
                                    <div>
                                        <label htmlFor="">Name</label>
                                        <input
                                            type="text"
                                            placeholder="Ex: Pearl Heli Tour (12 Mins. Ride)"
                                            name="name"
                                            value={data.name || ""}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 items-end gap-5 pt-10">
                                    <div className="">
                                        <label htmlFor="">
                                            Adult Age Limit
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="Ex: 60"
                                            name="adultAgeLimit"
                                            value={data.adultAgeLimit || 0}
                                            onChange={handleChange}
                                            // required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">
                                            Child Age Limit
                                        </label>
                                        <input
                                            type="number"
                                            name="childAgeLimit"
                                            value={data.childAgeLimit || ""}
                                            onChange={handleChange}
                                            required
                                            placeholder="Ex: 18"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">
                                            Infant Age Limit
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            placeholder="Ex: 2"
                                            name="infantAgeLimit"
                                            value={data.infantAgeLimit || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="flex items-center gap-[10px]">
                                        <input
                                            type="checkbox"
                                            name="childFree"
                                            className="w-[16px] h-[16px]"
                                            checked={data?.childFree}
                                            onChange={(e) =>
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        childFree:
                                                            e.target.checked,
                                                    };
                                                })
                                            }
                                        />
                                        <label htmlFor="" className="mb-0">
                                            Child Free Of Age
                                        </label>
                                    </div>
                                    <div className="flex items-center gap-[10px]">
                                        <input
                                            type="checkbox"
                                            name="infantFree"
                                            className="w-[16px] h-[16px]"
                                            checked={data?.infantFree}
                                            onChange={(e) =>
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        infantFree:
                                                            e.target.checked,
                                                    };
                                                })
                                            }
                                        />
                                        <label htmlFor="" className="mb-0">
                                            Infant Free Of Age
                                        </label>
                                    </div>
                                </div>{" "}
                                <div className="mt-5 grid grid-cols-3 gap-5 items-end">
                                    {attraction?.isApiConnected === true && (
                                        <div className="flex items-center gap-[10px]">
                                            <input
                                                type="checkbox"
                                                className="w-[16px] h-[16px]"
                                                checked={data?.isTimeSlot}
                                                onChange={(e) =>
                                                    setData((prev) => {
                                                        return {
                                                            ...prev,
                                                            isTimeSlot:
                                                                e.target
                                                                    .checked,
                                                        };
                                                    })
                                                }
                                            />
                                            <label htmlFor="" className="mb-0">
                                                Is Time Slot
                                            </label>
                                        </div>
                                    )}{" "}
                                </div>
                                <div className="mt-5 grid grid-cols-3 gap-5 items-end">
                                    <div>
                                        <div className="flex items-center gap-[10px]">
                                            <input
                                                type="checkbox"
                                                className="w-[16px] h-[16px]"
                                                checked={data.isPromoCode}
                                                onChange={(e) =>
                                                    setData((prev) => {
                                                        return {
                                                            ...prev,
                                                            isPromoCode:
                                                                e.target
                                                                    .checked,
                                                        };
                                                    })
                                                }
                                            />
                                            <label htmlFor="" className="mb-0">
                                                PromoCode Available
                                            </label>
                                        </div>
                                        {data.isPromoCode && (
                                            <div className="mt-2">
                                                <label htmlFor="">
                                                    PromoCode
                                                </label>
                                                <input
                                                    type="text"
                                                    name="promoCode"
                                                    value={data.promoCode || ""}
                                                    onChange={handleChange}
                                                    className="uppercase"
                                                    placeholder="Enter  promo code"
                                                    required
                                                />
                                            </div>
                                        )}
                                    </div>
                                    {data.isPromoCode && (
                                        <div>
                                            <label htmlFor="">
                                                PromoCode Amount Adult
                                            </label>
                                            <input
                                                type="number"
                                                name="promoAmountAdult"
                                                value={
                                                    data.promoAmountAdult || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Enter promo amount"
                                                required
                                            />
                                        </div>
                                    )}
                                    {data.isPromoCode && (
                                        <div>
                                            <label htmlFor="">
                                                PromoCode Amount Child
                                            </label>
                                            <input
                                                type="number"
                                                name="promoAmountChild"
                                                value={
                                                    data.promoAmountChild || ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Enter promo amount"
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="mt-5 grid grid-cols-3 gap-5 items-end">
                                    <div>
                                        <div className="flex items-center gap-[10px]">
                                            <input
                                                type="checkbox"
                                                className="w-[16px] h-[16px]"
                                                checked={data.isB2bPromoCode}
                                                onChange={(e) =>
                                                    setData((prev) => {
                                                        return {
                                                            ...prev,
                                                            isB2bPromoCode:
                                                                e.target
                                                                    .checked,
                                                        };
                                                    })
                                                }
                                            />
                                            <label htmlFor="" className="mb-0">
                                                B2b PromoCode Available
                                            </label>
                                        </div>
                                        {data.isB2bPromoCode && (
                                            <div className="mt-2">
                                                <label htmlFor="">
                                                    PromoCode
                                                </label>
                                                <input
                                                    type="text"
                                                    name="b2bPromoCode"
                                                    value={
                                                        data.b2bPromoCode || ""
                                                    }
                                                    onChange={handleChange}
                                                    className="uppercase"
                                                    placeholder="Enter  promo code"
                                                    required
                                                />
                                            </div>
                                        )}
                                    </div>
                                    {data.isB2bPromoCode && (
                                        <div>
                                            <label htmlFor="">
                                                PromoCode Amount Adult
                                            </label>
                                            <input
                                                type="number"
                                                name="b2bPromoAmountAdult"
                                                value={
                                                    data.b2bPromoAmountAdult ||
                                                    ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Enter promo amount"
                                                required
                                            />
                                        </div>
                                    )}
                                    {data.isB2bPromoCode && (
                                        <div>
                                            <label htmlFor="">
                                                PromoCode Amount Child
                                            </label>
                                            <input
                                                type="number"
                                                name="b2bPromoAmountChild"
                                                value={
                                                    data.b2bPromoAmountChild ||
                                                    ""
                                                }
                                                onChange={handleChange}
                                                placeholder="Enter promo amount"
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="mt-5">
                                    <div className="flex items-center gap-[10px]">
                                        <input
                                            type="checkbox"
                                            className="w-[16px] h-[16px]"
                                            checked={data.isGovtCharge}
                                            onChange={(e) =>
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        isGovtCharge:
                                                            e.target.checked,
                                                    };
                                                })
                                            }
                                        />
                                        <label htmlFor="" className="mb-0">
                                            Govt Charges
                                        </label>
                                    </div>
                                    {data.isGovtCharge && (
                                        <div className="mt-2">
                                            <label htmlFor="">
                                                {" "}
                                                Govt Charge
                                            </label>
                                            <input
                                                type="number"
                                                name="govtCharge"
                                                onChange={handleChange}
                                                className="w-[300px] "
                                                value={data.govtCharge || ""}
                                                placeholder="Enter govt charge"
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="mt-5">
                                    <div className="flex items-center gap-[10px]">
                                        <input
                                            type="checkbox"
                                            className="w-[16px] h-[16px]"
                                            checked={data.isVat}
                                            onChange={(e) =>
                                                setData((prev) => ({
                                                    ...prev,
                                                    isVat: e.target.checked,
                                                }))
                                            }
                                        />
                                        <label htmlFor="isVat" className="mb-0">
                                            Enable Vat
                                        </label>
                                    </div>

                                    {data.isVat && (
                                        <div className="flex items-center gap-[10px]">
                                            <input
                                                type="checkbox"
                                                className="w-[16px] h-[16px]"
                                                onChange={(e) =>
                                                    setData((prev) => ({
                                                        ...prev,
                                                        isInclusive:
                                                            e.target.checked,
                                                    }))
                                                }
                                                checked={data.isInclusive}
                                            />
                                            <label htmlFor="isInclusive">
                                                is Inclusive
                                            </label>
                                        </div>
                                    )}

                                    {data.isVat && (
                                        <div className="mt-2">
                                            <label htmlFor="vat">Vat</label>
                                            <input
                                                type="number"
                                                id="vat"
                                                name="vat"
                                                className="w-[300px]"
                                                onChange={handleChange}
                                                value={data.vat}
                                                placeholder="Enter Vat"
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                                {/* )} */}
                                {/* <div className="mt-5">
                                    <div className="flex items-center gap-[10px]">
                                        <input
                                            type="checkbox"
                                            className="w-[16px] h-[16px]"
                                            checked={data.isVat}
                                            onChange={(e) =>
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        isVat: e.target.checked,
                                                    };
                                                })
                                            }
                                        />
                                        <label htmlFor="" className="mb-0">
                                            Enable Vat Exclusive
                                        </label>
                                    </div>
                                    <span className="pt-2 text-[12px] text-red-500">
                                        (If Vat exclusive is not added then cost
                                        is vat inclusive )
                                    </span>
                                    {data.isVat && (
                                        <div className="mt-2">
                                            <label htmlFor="">
                                                Vat Exclusive In Percentage
                                            </label>
                                            <input
                                                type="number"
                                                name="vat"
                                                onChange={handleChange}
                                                value={data.vat || ""}
                                                placeholder="Enter Vat"
                                                required
                                            />
                                        </div>
                                    )}
                                </div> */}
                                <div className="mt-4">
                                    <label htmlFor="">Images</label>
                                    <input
                                        type="file"
                                        onChange={handleImageChange}
                                    />
                                </div>
                                <div className="flex flex-wrap items-center gap-[1.5em] mt-5">
                                    {newImages.map((image, index) => {
                                        return (
                                            <div
                                                className="relative group w-[130px] aspect-video rounded overflow-hidden cursor-pointer"
                                                key={index}
                                                onClick={() =>
                                                    removeNewImage(index)
                                                }
                                            >
                                                <img
                                                    src={URL.createObjectURL(
                                                        image,
                                                    )}
                                                    alt=""
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="hidden group-hover:flex absolute inset-0 bg-[#0005] text-xl items-center justify-center cursor-pointer text-red-500">
                                                    <MdDelete />
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {data?.images?.map((image, index) => {
                                        return (
                                            <div
                                                className="relative group w-[130px] aspect-video rounded overflow-hidden cursor-pointer"
                                                key={index}
                                                onClick={() =>
                                                    removeImage(index)
                                                }
                                            >
                                                <img
                                                    src={
                                                        config.SERVER_URL +
                                                        image
                                                    }
                                                    alt=""
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="hidden group-hover:flex absolute inset-0 bg-[#0005] text-xl items-center justify-center cursor-pointer text-red-500">
                                                    <MdDelete />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="col-span-3 mt-5">
                                    <label htmlFor="">Description</label>
                                    <div className="border border-t-0">
                                        <RichTextEditor
                                            getValue={(value) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        description: value,
                                                    };
                                                });
                                            }}
                                            initialValue={
                                                data?.description || ""
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="col-span-3 mt-5">
                                    <label htmlFor="">
                                        Terms And Conditions
                                    </label>
                                    <div className="border border-t-0">
                                        <RichTextEditor
                                            getValue={(value) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        termsAndConditions:
                                                            value,
                                                    };
                                                });
                                            }}
                                            initialValue={
                                                data?.termsAndConditions || ""
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="col-span-3 mt-5">
                                    <label htmlFor="">Overview</label>
                                    <div className="border border-t-0">
                                        <RichTextEditor
                                            getValue={(value) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        overview: value,
                                                    };
                                                });
                                            }}
                                            initialValue={data?.overview || ""}
                                        />
                                    </div>
                                </div>
                                <div className="col-span-3 mt-5">
                                    <label htmlFor="">
                                        Inculsions And Exclusions{" "}
                                    </label>
                                    <div className="border border-t-0">
                                        <RichTextEditor
                                            getValue={(value) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        inculsionsAndExclusions:
                                                            value,
                                                    };
                                                });
                                            }}
                                            initialValue={
                                                data?.inculsionsAndExclusions ||
                                                ""
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            <div
                                className={` ${
                                    section === "pricing" ? "" : "hidden"
                                }`}
                            >
                                {" "}
                                <div className="grid grid-cols-3 items-end gap-5 pt-10">
                                    <div>
                                        <label htmlFor="">Activity Type</label>
                                        <select
                                            name="activityType"
                                            value={data.activityType || ""}
                                            onChange={handleChange}
                                            id=""
                                        >
                                            <option value="" hidden>
                                                Select Activity Type
                                            </option>
                                            <option value="normal">
                                                Normal Activity
                                            </option>
                                            {attraction?.bookingType ===
                                                "booking" && (
                                                <option value="transfer">
                                                    Transfer Activity
                                                </option>
                                            )}
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="">Base</label>
                                        <select
                                            name="base"
                                            value={data.base || ""}
                                            onChange={handleChange}
                                            required
                                            id=""
                                        >
                                            <option value="person">
                                                Person
                                            </option>
                                            {/* <option value="private">Private</option> */}
                                            {attraction?.bookingType ===
                                                "booking" && (
                                                <>
                                                    {" "}
                                                    <option value="hourly">
                                                        Hourly
                                                    </option>{" "}
                                                    {data.activityType ===
                                                        "normal" && (
                                                        <option value="hourly-vehicle">
                                                            Hourly Vehicle
                                                        </option>
                                                    )}
                                                </>
                                            )}
                                        </select>
                                    </div>
                                    {data.base === "hourly" && (
                                        <>
                                            <div className="">
                                                <label htmlFor="">
                                                    Purchase Cost (Hourly)
                                                </label>
                                                <input
                                                    type="number"
                                                    placeholder="Enter hours count"
                                                    name="hourlyCost"
                                                    value={
                                                        data.hourlyCost || ""
                                                    }
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </>
                                    )}
                                    {data.base === "hourly-vehicle" && 
                                        data.activityType === "normal" && (
                                        <>
                                            <div className="">
                                                <label htmlFor="">
                                                    Purchase Cost (Hourly)
                                                </label>
                                                <input
                                                    type="number"
                                                    placeholder="Enter hours count"
                                                    name="hourlyCost"
                                                    value={
                                                        data.hourlyCost || ""
                                                    }
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="">
                                                <label htmlFor="capacity">
                                                    Capacity
                                                </label>
                                                  <input
                                                    type="number"
                                                    placeholder="Ex: 20"
                                                    name="capacity"
                                                    value={data.capacity || ""}
                                                    onChange={handleChange}
                                                    required
                                                    />
                                            </div>
                                            <div className="">
                                                <label htmlFor="minHour">
                                                    Minimum Hour
                                                </label>
                                                <select
                                                    name="minHour"
                                                    id="minHour"
                                                    value={data.minHour || ""}
                                                    onChange={handleChange}
                                                    required
                                                >
                                                    <option value="" disabled>
                                                        Select Min Hour
                                                    </option>
                                                    {Array.from(
                                                        { length: 10 },
                                                        (_, i) => i + 1,
                                                    ).map((num) => (
                                                        <option
                                                            key={num}
                                                            value={num}
                                                        >
                                                            {num}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </>
                                    )}
                                </div>
                                <div className="mt-2">
                                    {data.activityType === "normal" &&
                                        data.base === "person" && (
                                            <>
                                                <h1 className="text-[16px] py-2 font-[600] underline pb-4">
                                                    Price
                                                </h1>
                                                <ActivityPricingTable
                                                    setPricing={
                                                        setTicketPricing
                                                    }
                                                    pricing={ticketPricing}
                                                    seasons={seasons}
                                                />
                                            </>
                                        )}
                                </div>
                                <div className="flex items-center gap-[10px] pt-10">
                                    <input
                                        type="checkbox"
                                        className="w-[16px] h-[16px]"
                                        checked={data.isSharedTransferAvailable}
                                        onChange={(e) =>
                                            setData((prev) => {
                                                return {
                                                    ...prev,
                                                    isSharedTransferAvailable:
                                                        e.target.checked,
                                                };
                                            })
                                        }
                                    />
                                    <label
                                        htmlFor=""
                                        className="mb-0 text-[16px] py-2 font-[600]"
                                    >
                                        Shared Transfer Available
                                    </label>
                                </div>
                                {data.isSharedTransferAvailable && (
                                    <div className="mt-2">
                                        <h1 className="text-[16px] py-2 font-[600] underline  pb-4">
                                            Shared Transfer Price
                                        </h1>
                                        <ActivitySharedPricingTable
                                            setPricing={
                                                setSharedTransferPricing
                                            }
                                            pricing={sharedTransferPricing}
                                            seasons={seasons}
                                        />{" "}
                                    </div>
                                )}
                                <div className="mt-5">
                                    <div className="flex items-center gap-[10px]">
                                        <input
                                            type="checkbox"
                                            className="w-[16px] h-[16px]"
                                            checked={
                                                data.isPrivateTransferAvailable
                                            }
                                            onChange={(e) =>
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        isPrivateTransferAvailable:
                                                            e.target.checked,
                                                    };
                                                })
                                            }
                                        />
                                        <label
                                            htmlFor=""
                                            className="mb-0 text-[16px] py-2 font-[600]"
                                        >
                                            Private Transfer Available
                                        </label>
                                    </div>

                                    {data.isPrivateTransferAvailable && (
                                        <div className="mt-2">
                                            <h1 className="text-[16px] py-2 font-[600] underline  pb-4">
                                                Private Transfer Price
                                            </h1>
                                            <ActivityPrivatePricingTable
                                                vehicles={vehicles}
                                                pricing={privateTransferPricing}
                                                setPricing={
                                                    setPrivateTransferPricing
                                                }
                                                seasons={seasons}
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="mt-4 flex items-center justify-end gap-[12px]">
                                    <button
                                        className="bg-slate-300 text-textColor px-[15px]"
                                        type="button"
                                        onClick={() => navigate(-1)}
                                    >
                                        Cancel
                                    </button>
                                    <button className="w-[150px]">
                                        {isLoading ? (
                                            <BtnLoader />
                                        ) : (
                                            "Update Activity"
                                        )}
                                    </button>
                                </div>
                            </div>
                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                        </form>
                        <div
                            className={` ${
                                section === "costing" ? "" : "hidden"
                            }`}
                        >
                            {" "}
                            <ActivityCostingTab
                                data={data}
                                activityId={activityId}
                                seasons={seasons}
                                vehicles={vehicles}
                            />
                        </div>
                        <div
                            className={` ${
                                section === "markup" ? "w-full " : "hidden"
                            }`}
                        >
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Index
                                            </th>
                                            <th className="font-[500] p-3">
                                                Name
                                            </th>
                                            <th className="font-[500] p-3">
                                                Adult Markup Type
                                            </th>
                                            <th className="font-[500] p-3">
                                                Adult Markup
                                            </th>
                                            <th className="font-[500] p-3">
                                                Child Markup Type
                                            </th>
                                            <th className="font-[500] p-3">
                                                Child Markup
                                            </th>

                                            <th className="font-[500] p-3">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm ">
                                        {profiles?.map((profile, index) => {
                                            return (
                                                <ActivityMarkupRow
                                                    index={index}
                                                    profile={profile}
                                                    markupUpdate={markupUpdate}
                                                    setMarkupUpdate={
                                                        setMarkupUpdate
                                                    }
                                                    // section={section}
                                                />
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                        </div>
                        {/* Timeslot section */}
                        <div
                            className={`${
                                data.isTimeSlot && section === "timeslot"
                                    ? ""
                                    : "hidden"
                            } pt-6`}
                        >
                            <div className="grid grid-cols-3 gap-4 items-end">
                                <div>
                                    <label htmlFor="">From Time</label>
                                    <input
                                        ref={fromTimeRef}
                                        type="time"
                                        value={newFromTime}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                toTimeRef.current &&
                                                    toTimeRef.current.focus();
                                            }
                                        }}
                                        onChange={(e) =>
                                            setNewFromTime(e.target.value)
                                        }
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">To Time</label>
                                    <input
                                        ref={toTimeRef}
                                        type="time"
                                        value={newToTime}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                addSlotBtnRef.current &&
                                                    addSlotBtnRef.current.focus();
                                            }
                                        }}
                                        onChange={(e) =>
                                            setNewToTime(e.target.value)
                                        }
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        ref={addSlotBtnRef}
                                        className="px-3 py-2 text-white"
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.preventDefault();
                                                handleAddTimeslot();
                                            }
                                        }}
                                        onClick={handleAddTimeslot}
                                    >
                                        Add Timeslot
                                    </button>
                                </div>
                                <div className="text-red-500 text-sm">
                                    {timeSlotError}
                                </div>
                            </div>

                            <div className="mt-4">
                                <label className="mb-2 block">
                                    Added Timeslots
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {timeSlots.length ? (
                                        timeSlots.map((ts, idx) => (
                                            <div
                                                key={idx}
                                                className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-2"
                                            >
                                                <span className="text-sm">
                                                    {`${moment(
                                                        ts.fromTime,
                                                        "HH:mm",
                                                    ).format(
                                                        "hh:mm A",
                                                    )} - ${moment(
                                                        ts.toTime,
                                                        "HH:mm",
                                                    ).format("hh:mm A")}`}
                                                </span>

                                                <button
                                                    type="button"
                                                    className="text-red-600"
                                                    onClick={() => {
                                                        setTimeSlots(
                                                            timeSlots.filter(
                                                                (_, i) =>
                                                                    i !== idx,
                                                            ),
                                                        );
                                                    }}
                                                >
                                                    <MdDelete />
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-sm text-gray-500">
                                            No timeslots added
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-3">
                                <button
                                    disabled={isTimeslotLoading}
                                    className="px-4 py-2 text-white"
                                    onClick={handleUpdateTimeSlots}
                                >
                                    {isTimeslotLoading ? (
                                        <BtnLoader />
                                    ) : (
                                        "Update Timeslots"
                                    )}
                                </button>

                                <button
                                    className="px-4 py-2 bg-gray-200"
                                    onClick={() => {
                                        // Reset timeslots to original
                                        setTimeSlots(initialTimeSlots || []);
                                        setTimeSlotError("");
                                    }}
                                >
                                    Reset
                                </button>

                                {error && (
                                    <div className="text-red-500">{error}</div>
                                )}
                            </div>
                        </div>{" "}
                        <div
                            className={` ${
                                section === "quotation" ? "" : "hidden"
                            }`}
                        >
                            <div
                                className={` ${
                                    section === "quotation"
                                        ? "w-full"
                                        : "hidden"
                                }`}
                            >
                                <AddQuotationDetails
                                    data={data}
                                    setData={setData}
                                    attraction={attraction}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
