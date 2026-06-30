import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import { BiEditAlt, BiPlus } from "react-icons/bi";
import { Link, useParams } from "react-router-dom";

import axios from "../../../axios";
import {
    deleteAttractionActivity,
    isActiveActivity,
} from "../../../redux/slices/attractionFormSlice";
import UploadTicketModal from "./UploadTicketModal";
import { hasPermission, priceConversion } from "../../../utils";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import B2cAttractionMarkupEditModal from "./B2cAttractionMarkupEditModal";
import { RiCloseCircleFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import {  Loader } from "../../../components";

export default function SingleActivityRow({ activity, handleTicketInventory }) {
    const { data } = useSelector((state) => state.attractionForm);
    const { jwtToken, admin } = useSelector((state) => state.admin);
    const [isB2cActiveStatus, setIsB2cActiveStatus] = useState(
        activity?.isB2cActive
    );
    const [isB2bActiveStatus, setIsB2bActiveStatus] = useState(
        activity?.isB2bActive
    );
    const [isApiActiveStatus, setIsApiActiveStatus] = useState(activity?.isApiActive)
    const { selectedCurrency } = useSelector((state) => state.general);
    const { id } = useParams();
    const dispatch = useDispatch();
    const [b2cmarkup, setB2cMarkup] = useState({
        childMarkup: activity.markup?.childMarkup,
        childMarkupType: activity.markup?.childMarkupType,
        adultMarkup: activity.markup?.adultMarkup,
        adultMarkupType: activity.markup?.adultMarkupType,
        infantMarkup: activity?.markup?.infantMarkup,
        infantMarkupType: activity?.markup?.infantMarkupType,
    });
    const [isMarkupModalOpen, setIsMarkupModalOpen] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [updatingType, setUpdatingType] = useState(null);
    const deleteActivity = async () => {
        try {
            const isConfirm = window.confirm("Are you sure to delete?");
            if (isConfirm) {
                await axios.delete(
                    `/attractions/activities/delete/${activity?._id}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
                dispatch(deleteAttractionActivity(activity?._id));
            }
        } catch (err) {
            console.log(err);
        }
    };

    const changeActiveStatus = async () => {
        try {
            setIsUpdating(true);
            setUpdatingType("b2c");
            let response = await axios.patch(
                `/attractions/update/activities/${activity?._id}/is-active`,
                { isB2cActive: !isB2cActiveStatus },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setIsB2cActiveStatus(response?.data?.isB2cActive);
            setIsUpdating(false);
        } catch (err) {
            console.log(err);
            setIsUpdating(false);
        }
    };

    const changeB2bActiveStatus = async () => {
        try {
            setIsUpdating(true);
            setUpdatingType("b2b");
            let response = await axios.patch(
                `/attractions/update/activities/${activity?._id}/is-active`,
                { isB2bActive: !isB2bActiveStatus },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setIsB2bActiveStatus(response?.data?.isB2bActive);
            setIsUpdating(false);
        } catch (err) {
            console.log(err);
            setIsUpdating(false);
        }
    };
    const changeApiActiveStatus = async () => {
        try {
            setIsUpdating(true);
            setUpdatingType("api");
            let response = await axios.patch(
                `/attractions/update/activities/${activity?._id}/is-active`,
                { isApiActive: !isApiActiveStatus },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );
            setIsApiActiveStatus(response?.data?.isApiActive);
            setIsUpdating(false);
        } catch (err) {
            console.log(err);
            setIsUpdating(false);
        }
    };

    return (
        <tr className="border-b border-tableBorderColor">
            <td className="p-3">
                <span className="block">{activity?.name}</span>
            </td>
            <td className="p-3 capitalize">
                {activity?.activityType} ({activity?.base})
            </td>
            {/* <td className="p-3">
                {activity?.adultCost
                    ? priceConversion(
                          activity?.adultCost,
                          selectedCurrency,
                          true
                      )
                    : "N/A"}
            </td>
            <td className="p-3">
                {activity?.childCost
                    ? priceConversion(
                          activity?.childCost,
                          selectedCurrency,
                          true
                      )
                    : "N/A"}
            </td>
            <td className="p-3">
                {activity?.infantCost
                    ? priceConversion(
                          activity?.infantCost,
                          selectedCurrency,
                          true
                      )
                    : "N/A"}
            </td>
            <td className="p-3">
                {activity?.hourlyCost
                    ? priceConversion(
                          activity?.hourlyCost,
                          selectedCurrency,
                          true
                      )
                    : "N/A"}
            </td> */}
            {/* <td className="p-3">{activity?.isVat ? activity?.vat + "%" : "N/A"}</td>
            <td className="p-3">
                {activity?.sharedTransferPrice ? activity?.sharedTransferPrice + " AED" : "N/A"}
            </td>
            <td className="p-3">
                {activity?.privateTransferPrice ? activity?.privateTransferPrice + " AED" : "N/A"}
            </td> */}
            {data?.bookingType === "ticket" && (
                <>
                    <td className="p-3">
                        <Link
                            to={`/attractions/${id}/activities/${activity?._id}/tickets`}
                            className="block font-medium text-blue-500 underline"
                        >
                            View Tickets
                        </Link>
                    </td>
                    <td
                        onClick={() => {
                            handleTicketInventory(activity?._id);
                        }}
                    >
                        <button className="px-3 bg-orange-500">
                            + Add Purchase Entry
                        </button>
                    </td>
                </>
            )}
            {/* <td className="p-3 items-center">
                {activity.isPromoCode ? (
                    <>
                        <span className="block">{activity?.promoCode || "N/A"}</span>
                        <span className="block">
                            ({activity?.promoAmount + "AED" || "N/A"})
                        </span>{" "}
                    </>
                ) : (
                    <span className="block">{"N/A"}</span>
                )}
            </td> */}
            <td className="font-[500] p-3 text-left">
                <div className="flex items-center gap-[15px]">
                    {b2cmarkup?.adultMarkup
                        ? b2cmarkup?.adultMarkup +
                          (b2cmarkup?.adultMarkupType === "percentage"
                              ? "%"
                              : " AED")
                        : "N/A"}

                    <button
                        className="h-auto bg-transparent text-blue-500 text-sm underline font-normal "
                        onClick={() => setIsMarkupModalOpen(true)}
                    >
                        Edit
                    </button>

                    {isMarkupModalOpen && (
                        <B2cAttractionMarkupEditModal
                            b2cmarkup={b2cmarkup}
                            setB2cMarkup={setB2cMarkup}
                            setIsMarkupModalOpen={setIsMarkupModalOpen}
                            activity={activity?._id}
                            isTimeSlot={activity?.isTimeSlot}
                        />
                    )}
                </div>
            </td>
            <td className="p-3">
                <div className="flex gap-[10px]">
                    <button
                        className="h-auto bg-transparent text-grayColor text-xl"
                        onClick={changeActiveStatus}
                        disabled={isUpdating}
                    >
                        {isUpdating && updatingType === "b2c" ? (
                            <Loader />
                        ) : isB2cActiveStatus ? (
                            <TiTick className="text-green-500" />
                        ) : (
                            <RiCloseCircleFill className="text-red-500" />
                        )}
                    </button>
                </div>
            </td>
            <td className="p-3">
                <div className="flex gap-[10px]">
                    <button
                        className="h-auto bg-transparent text-grayColor text-xl"
                        onClick={changeB2bActiveStatus}
                        disabled={isUpdating}
                    >
                        {isUpdating && updatingType === "b2b" ? (
                            <Loader />
                        ) : isB2bActiveStatus ? (
                            <TiTick className="text-green-500" />
                        ) : (
                            <RiCloseCircleFill className="text-red-500" />
                        )}
                    </button>
                </div>
            </td>
            <td className="p-3">
                <div className="flex gap-[10px]">
                    <button
                        className="h-auto bg-transparent text-grayColor text-xl"
                        onClick={changeApiActiveStatus}
                        disabled={isUpdating}
                    >
                        {isUpdating && updatingType === "api" ? (
                            <Loader />
                        ) : isApiActiveStatus ? (
                            <TiTick className="text-green-500" />
                        ) : (
                            <RiCloseCircleFill className="text-red-500" />
                        )}
                    </button>
                </div>
            </td>
            <td className="p-3">
                <div className="flex gap-[10px]">
                    {" "}
                    {hasPermission({
                        roles: admin?.roles,
                        name: "attractions",
                        permission: "delete",
                    }) && (
                        <button
                            className="h-auto bg-transparent text-red-500 text-xl"
                            onClick={() => deleteActivity(activity?._id)}
                        >
                            <MdDelete />
                        </button>
                    )}{" "}
                    {hasPermission({
                        roles: admin?.roles,
                        name: "attractions",
                        permission: "update",
                    }) && (
                        <Link to={`activities/${activity?._id}/edit`}>
                            <button className="h-auto bg-transparent text-green-500 text-xl">
                                <BiEditAlt />
                            </button>
                        </Link>
                    )}
                </div>
            </td>
        </tr>
    );
}
