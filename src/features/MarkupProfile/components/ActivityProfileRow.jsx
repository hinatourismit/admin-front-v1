import React, { useEffect } from "react";
import { useState } from "react";
import moment from "moment";

import AttracitonMarkupModal from "./AttractionMarkupModal";
import { priceConversion } from "../../../utils";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "../../../axios";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { BtnLoader } from "../../../components";

export default function ActivityProfileRow({
    activities,
    setAttractionList,
    setInitalAttractionList,
    rowClass,
    index,
    type,
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { selectedCurrency } = useSelector((state) => state.general);
    const { profileId, marketId } = useParams();
    const { id } = useParams();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);

    const [formData, setFormData] = useState({
        activity: activities?._id,
        adultMarkupType: activities?.adultMarkup?.markupType,
        adultMarkup: activities?.adultMarkup?.markup,
        childMarkup: activities?.childMarkup?.markup,
        childMarkupType: activities?.childMarkup?.markupType,
        timeSlotMarkups: activities?.timeSlotMarkups || [],
        isEdit: activities?.isEdit || false,
        transferMarkup: activities?.transferMarkup,
        transferMarkupType: activities?.transferMarkupType,
    });

    const [editingSlotIndex, setEditingSlotIndex] = useState(null);
    const [editingSlotForm, setEditingSlotForm] = useState({
        adultMarkup: {
            markup: 0,
            markupType: "flat",
        },
        childMarkup: {
            markup: 0,
            markupType: "flat",
        },
    });

    const [expanded, setExpanded] = useState(false);

    console.log("activities in row:", editingSlotForm);

    const handleEditSlot = (i) => {
        const slot =
            formData?.timeSlotMarkups?.[i] ||
            activities?.timeSlotMarkups?.[i] ||
            {};
        setEditingSlotIndex(i);
        setEditingSlotForm({
            adultMarkup: {
                markup: slot?.adultMarkup?.markup || 0,
                markupType: slot?.adultMarkup?.markupType || "flat",
            },
            childMarkup: {
                markup: slot?.childMarkup?.markup || 0,
                markupType: slot?.childMarkup?.markupType || "flat",
            },
        });
    };

    const handleSlotChange = (e) => {
        const { name, value } = e.target;
        setEditingSlotForm((prev) => {
            if (name === "adultMarkup" || name === "adultMarkupType") {
                return {
                    ...prev,
                    adultMarkup: {
                        ...prev.adultMarkup,
                        [name === "adultMarkup" ? "markup" : "markupType"]:
                            value,
                    },
                };
            } else if (name === "childMarkup" || name === "childMarkupType") {
                return {
                    ...prev,
                    childMarkup: {
                        ...prev.childMarkup,
                        [name === "childMarkup" ? "markup" : "markupType"]:
                            value,
                    },
                };
            }
        });
    };

    const handleCancelSlot = () => {
        setEditingSlotIndex(null);
        setEditingSlotForm({
            adultMarkup: {
                markup: 0,
                markupType: "flat",
            },
            childMarkup: {
                markup: 0,
                markupType: "flat",
            },
        });
    };

    const handleSaveSlot = async (i) => {
        const sourceSlots = formData?.timeSlotMarkups || [];

        await handleSubmit({ ...sourceSlots[i], ...editingSlotForm }, i);

        setEditingSlotIndex(null);
        setEditingSlotForm({
            adultMarkup: {
                markup: 0,
                markupType: "flat",
            },
            childMarkup: {
                markup: 0,
                markupType: "flat",
            },
        });
    };

    const handleChange = (e) => {
        setFormData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSubmit = async (timeSlotMarkup, timeSlotIndex) => {
        try {
            if (type === "market") {
                if (marketId) {
                    const response = await axios.post(
                        `/market/update-activities-profile/${marketId}`,
                        {
                            ...formData,
                            timeSlotMarkups: timeSlotMarkup
                                ? [timeSlotMarkup]
                                : [],
                        },
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        },
                    );
                } else {
                    const response = await axios.post(
                        `/market/b2b/update-activities-profile/${id}`,
                        {
                            ...formData,
                            timeSlotMarkups: timeSlotMarkup
                                ? [timeSlotMarkup]
                                : [],
                        },
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        },
                    );
                }
            } else {
                if (profileId) {
                    const response = await axios.post(
                        `/profile/update-activities-profile/${profileId}`,
                        {
                            ...formData,
                            timeSlotMarkups: timeSlotMarkup
                                ? [timeSlotMarkup]
                                : [],
                        },
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        },
                    );
                } else {
                    const response = await axios.post(
                        `/profile/b2b/update-activities-profile/${id}`,
                        {
                            ...formData,
                            timeSlotMarkups: timeSlotMarkup
                                ? [timeSlotMarkup]
                                : [],
                        },
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        },
                    );
                }
            }
            // Find the index of the existing activity in the `activity` array

            setAttractionList((preAttr) => {
                return preAttr.map((attraction) => {
                    return {
                        ...attraction,
                        activities: attraction.activities.map((activity) => {
                            if (
                                activity._id.toString() ===
                                formData.activity.toString()
                            ) {
                                return {
                                    ...activity,
                                    adultMarkup: {
                                        markupType: formData?.adultMarkupType,
                                        markup: formData?.adultMarkup,
                                    },
                                    childMarkup: {
                                        markupType: formData?.childMarkupType,
                                        markup: formData?.childMarkup,
                                    },
                                    hasTimeBasedMarkup:
                                        formData?.hasTimeBasedMarkup || false,
                                    timeSlotMarkups:
                                        formData?.timeSlotMarkups?.map(
                                            (slot, idx) =>
                                                idx === timeSlotIndex
                                                    ? {
                                                          ...slot,
                                                          ...timeSlotMarkup,
                                                      }
                                                    : slot,
                                        ) || [],
                                    transferMarkup: formData?.transferMarkup,
                                    transferMarkupType:
                                        formData?.transferMarkupType,
                                    isEdit: true,
                                };
                            } else {
                                return activity;
                            }
                        }),
                    };
                });
            });

            setInitalAttractionList((preAttr) => {
                return preAttr.map((attraction) => {
                    return {
                        ...attraction,
                        activities: attraction.activities.map((activity) => {
                            if (
                                activity._id.toString() ===
                                formData.activity.toString()
                            ) {
                                return {
                                    ...activity,
                                    adultMarkup: {
                                        markupType: formData?.adultMarkupType,
                                        markup: formData?.adultMarkup,
                                    },
                                    childMarkup: {
                                        markupType: formData?.childMarkupType,
                                        markup: formData?.childMarkup,
                                    },
                                    hasTimeBasedMarkup:
                                        formData?.hasTimeBasedMarkup || false,
                                    timeSlotMarkups:
                                        formData?.timeSlotMarkups?.map(
                                            (slot, idx) =>
                                                idx === timeSlotIndex
                                                    ? {
                                                          ...slot,
                                                          ...timeSlotMarkup,
                                                      }
                                                    : slot,
                                        ) || [],
                                    transferMarkup: formData?.transferMarkup,
                                    transferMarkupType:
                                        formData?.transferMarkupType,
                                    isEdit: true,
                                };
                            } else {
                                return activity;
                            }
                        }),
                    };
                });
            });

            setIsModalOpen(false);
        } catch (error) {
            console.log("error", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        setFormData({
            activity: activities?._id,
            adultMarkupType: activities?.adultMarkup?.markupType,
            adultMarkup: activities?.adultMarkup?.markup,
            childMarkupType: activities?.childMarkup?.markupType,
            childMarkup: activities?.childMarkup?.markup,
            transferMarkup: activities?.transferMarkup,
            transferMarkupType: activities?.transferMarkupType,
            hasTimeBasedMarkup: activities?.hasTimeBasedMarkup,
            timeSlotMarkups: activities?.timeSlotMarkups || [],
        });
    }, [activities]);

    return (
        <>
            <tr
                className={
                    `border-b border-tableBorderColor text-textColor ${rowClass} ` +
                    (formData?.hasTimeBasedMarkup ? "cursor-pointer" : "")
                }
                onClick={() => setExpanded(!expanded)}
            >
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{activities?.name}</td>
                <td className="p-3">{activities?.activityType}</td>
                {type === "market" && (
                    <>
                        {isModalOpen ? (
                            <td className="p-3">
                                <select
                                    name="transferMarkupType"
                                    value={formData?.transferMarkupType || ""}
                                    onChange={handleChange}
                                >
                                    <option value="" hidden>
                                        Markup Type
                                    </option>
                                    <option value="flat">flat</option>
                                    <option value="percentage">
                                        percentage
                                    </option>
                                </select>{" "}
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>
                                    {formData?.transferMarkupType
                                        ? formData?.transferMarkupType
                                        : "N/A"}{" "}
                                </span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <input
                                    type="number"
                                    name="transferMarkup"
                                    value={formData?.transferMarkup || ""}
                                    onChange={handleChange}
                                    className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                />
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>
                                    {formData?.transferMarkup?.toString()}
                                </span>
                            </td>
                        )}
                    </>
                )}

                {!formData?.hasTimeBasedMarkup ? (
                    <>
                        {isModalOpen ? (
                            <td className="p-3">
                                <select
                                    name="adultMarkupType"
                                    value={formData?.adultMarkupType || ""}
                                    onChange={handleChange}
                                >
                                    <option value="" hidden>
                                        Adult Markup Type
                                    </option>
                                    <option value="flat">flat</option>
                                    <option value="percentage">
                                        percentage
                                    </option>
                                </select>{" "}
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>
                                    {formData?.adultMarkupType
                                        ? formData?.adultMarkupType
                                        : "N/A"}{" "}
                                </span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <input
                                    type="number"
                                    name="adultMarkup"
                                    value={formData?.adultMarkup || ""}
                                    onChange={handleChange}
                                    className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                />
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>{formData?.adultMarkup?.toString()}</span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <select
                                    name="childMarkupType"
                                    value={formData?.childMarkupType || ""}
                                    onChange={handleChange}
                                >
                                    <option value="" hidden>
                                        Child Markup Type
                                    </option>
                                    <option value="flat">flat</option>
                                    <option value="percentage">
                                        percentage
                                    </option>
                                </select>{" "}
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>
                                    {formData?.childMarkupType
                                        ? formData?.childMarkupType
                                        : "N/A"}{" "}
                                </span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <input
                                    type="number"
                                    name="childMarkup"
                                    value={formData?.childMarkup || ""}
                                    onChange={handleChange}
                                    className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                />
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>{formData?.childMarkup?.toString()}</span>
                            </td>
                        )}{" "}
                    </>
                ) : (
                    <td className="p-3 capitalize"></td>
                )}
                {formData?.hasTimeBasedMarkup && (
                    <>
                        {" "}
                        <td className="p-3 capitalize"></td>
                        {type !== "market" && (
                            <td className="p-3 capitalize"></td>
                        )}
                        <td className="p-3 capitalize">Time based</td>
                        <td className="p-3 capitalize">
                            {expanded ? <FaAngleUp /> : <FaAngleDown />}
                        </td>
                    </>
                )}
                {!formData?.hasTimeBasedMarkup || type === "market" ? (
                    isModalOpen ? (
                        <td className="p-3" onClick={() => handleSubmit()}>
                            <button
                                disabled={isSubmitting}
                                className="w-[50px] bg-green-500"
                            >
                                {isSubmitting ? <BtnLoader /> : "Apply"}
                            </button>
                        </td>
                    ) : (
                        <td
                            className="p-3"
                            onClick={() => setIsModalOpen(true)}
                        >
                            <button className="w-[50px]">Edit </button>
                        </td>
                    )
                ) : (
                    <></>
                )}
            </tr>

            {/* Time-slot rows (one row per time pair) */}
            {expanded && formData?.hasTimeBasedMarkup
                ? (activities?.timeSlotMarkups || []).map((ts, i) => {
                      return (
                          <tr
                              key={i}
                              className={`border-b border-tableBorderColor text-textColor ${rowClass}`}
                          >
                              <td className="p-3">{`${index + 1}.${i + 1}`}</td>
                              <td className="p-3">
                                  {" "}
                                  {`${moment(ts.fromTime, "HH:mm").format(
                                      "hh:mm A",
                                  )} - ${moment(ts.toTime, "HH:mm").format(
                                      "hh:mm A",
                                  )}`}
                              </td>
                              <td className="p-3">{""}</td>
                              {type === "market" && (
                                  <>
                                      <td className="p-3">N/A</td>
                                      <td className="p-3">N/A</td>
                                  </>
                              )}

                              <td className="p-3">
                                  {editingSlotIndex === i ? (
                                      <select
                                          name="adultMarkupType"
                                          value={
                                              editingSlotForm.adultMarkup
                                                  ?.markupType || ""
                                          }
                                          onChange={handleSlotChange}
                                      >
                                          <option value="" hidden>
                                              Adult Markup Type
                                          </option>
                                          <option value="flat">flat</option>
                                          <option value="percentage">
                                              percentage
                                          </option>
                                      </select>
                                  ) : (
                                      <span className="capitalize">
                                          {ts.adultMarkup?.markupType || "N/A"}
                                      </span>
                                  )}
                              </td>

                              <td className="p-3">
                                  {editingSlotIndex === i ? (
                                      <input
                                          type="number"
                                          name="adultMarkup"
                                          value={
                                              editingSlotForm.adultMarkup
                                                  ?.markup || ""
                                          }
                                          onChange={handleSlotChange}
                                          className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                      />
                                  ) : (
                                      <span>
                                          {ts.adultMarkup?.markup?.toString() ??
                                              "N/A"}
                                      </span>
                                  )}
                              </td>

                              <td className="p-3">
                                  {editingSlotIndex === i ? (
                                      <select
                                          name="childMarkupType"
                                          value={
                                              editingSlotForm.childMarkup
                                                  ?.markupType || ""
                                          }
                                          onChange={handleSlotChange}
                                      >
                                          <option value="" hidden>
                                              Child Markup Type
                                          </option>
                                          <option value="flat">flat</option>
                                          <option value="percentage">
                                              percentage
                                          </option>
                                      </select>
                                  ) : (
                                      <span className="capitalize">
                                          {ts.childMarkup?.markupType || "N/A"}
                                      </span>
                                  )}
                              </td>

                              <td className="p-3">
                                  {editingSlotIndex === i ? (
                                      <input
                                          type="number"
                                          name="childMarkup"
                                          value={
                                              editingSlotForm.childMarkup
                                                  ?.markup || ""
                                          }
                                          onChange={handleSlotChange}
                                          className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                      />
                                  ) : (
                                      <span>
                                          {ts?.childMarkup?.markup?.toString() ??
                                              "N/A"}
                                      </span>
                                  )}
                              </td>

                              <td className="p-3">
                                  {editingSlotIndex === i ? (
                                      <div className="flex gap-2">
                                          <button
                                              className="px-3 py-1 bg-green-500 text-white"
                                              onClick={() => handleSaveSlot(i)}
                                          >
                                              Save
                                          </button>
                                          <button
                                              className="px-3 py-1 bg-slate-300 text-textColor"
                                              onClick={handleCancelSlot}
                                          >
                                              Cancel
                                          </button>
                                      </div>
                                  ) : (
                                      <button
                                          className="px-3 py-1"
                                          onClick={() => handleEditSlot(i)}
                                      >
                                          Edit
                                      </button>
                                  )}
                              </td>
                          </tr>
                      );
                  })
                : null}
        </>
    );
}
