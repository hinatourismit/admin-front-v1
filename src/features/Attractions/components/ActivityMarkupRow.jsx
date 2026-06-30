import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "../../../axios";
import { BtnLoader, PageLoader } from "../../../components";
import ResellerSelectionActivityModal from "../../MarkupProfile/components/ResellerSelectionActivityModal";
import ResellerSelectionModal from "../../MarkupProfile/components/ResellerSelectionModal";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import moment from "moment";

export default function ActivityMarkupRow({
    profile,
    markupUpdate,
    setMarkupUpdate,
    index,
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { activityId } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const [updateAllLoader, setUpdateAllLoader] = useState(false);
    const [updateProfileLoader, setUpdateProfileLoader] = useState(false);
    const [updateSelectedModal, setUpdateSelectedModal] = useState(false);
    const [b2b, setB2b] = useState([]);
    const [expanded, setExpanded] = useState(false);
    const [data, setData] = useState({
        profileId: profile._id,
        adultMarkupType: profile?.adultMarkupType,
        adultMarkup: profile?.adultMarkup,
        childMarkupType: profile?.childMarkupType,
        childMarkup: profile?.childMarkup,
        hasTimeBasedMarkup: profile?.hasTimeBasedMarkup,
        timeSlotMarkups: profile?.timeSlotMarkups || [],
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
    const [editingSlotForm2, setEditingSlotForm2] = useState({
        adultMarkup: {
            markup: 0,
            markupType: "flat",
        },
        childMarkup: {
            markup: 0,
            markupType: "flat",
        },
    });

    const handleEditSlot = (i) => {
        const slot =
            data?.timeSlotMarkups?.[i] || data?.timeSlotMarkups?.[i] || {};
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

    const handleSlotChange = (e, i) => {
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

    const handleSaveSlot = async (i, fn) => {
        const sourceSlots = data?.timeSlotMarkups || [];

        await fn({ ...sourceSlots[i], ...editingSlotForm }, i);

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
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const onHandleEdit = (e) => {
        try {
            e.preventDefault();
            setIsModalOpen(true);
        } catch (e) {
            console.log(e);
        }
    };

    const onHandleSubmit = async (timeSlotIndex, timeSlotMarkup) => {
        // Find the index of the existing activity in the `activity` array
        const existingActivityIndex = markupUpdate.findIndex(
            (markups) => markups.profileId === data.profileId,
        );

        // If an existing activity was found, update it with the new `formData`
        if (existingActivityIndex !== -1) {
            const updatedActivity = {
                ...markupUpdate[existingActivityIndex],
                adultMarkupType: data.adultMarkupType,
                adultMarkup: data.adultMarkup,
                childMarkupType: data.childMarkupType,
                childMarkup: data.childMarkup,
                timeSlotMarkups:
                    data?.timeSlotMarkups?.map((slot, idx) =>
                        idx === timeSlotIndex
                            ? {
                                  ...slot,
                                  ...timeSlotMarkup,
                              }
                            : slot,
                    ) || [],
            };

            const updatedActivityList = [...markupUpdate];
            updatedActivityList[existingActivityIndex] = updatedActivity;

            setMarkupUpdate(updatedActivityList);
        } else {
            // If the `formData` corresponds to a new activity, add it to the `activity` array
            setMarkupUpdate([
                ...markupUpdate,
                {
                    profileId: data.profileId,
                    adultMarkupType: data.adultMarkupType,
                    adultMarkup: data.adultMarkup,
                    childMarkupType: data.childMarkupType,
                    childMarkup: data.childMarkup,
                    timeSlotMarkups:
                        data?.timeSlotMarkups?.map((slot, idx) =>
                            idx === timeSlotIndex
                                ? {
                                      ...slot,
                                      ...timeSlotMarkup,
                                  }
                                : slot,
                        ) || [],
                },
            ]);
        }

        if (timeSlotIndex >= 0 && timeSlotMarkup) {
            setData((prev) => {
                return {
                    ...prev,
                    timeSlotMarkups: prev.timeSlotMarkups.map((slot, idx) => {
                        if (idx === timeSlotIndex) {
                            return {
                                ...slot,
                                ...timeSlotMarkup,
                            };
                        }

                        return slot;
                    }),
                };
            });
        }

        setIsModalOpen(false);
        // setData(formData);
    };

    const handleUpdateProfile = async (timeSlotMarkup, timeSlotIndex) => {
        try {
            setUpdateProfileLoader(true);
            const response = await axios.post(
                `/profile/update-profile-activity/${profile._id}`,
                {
                    ...data,
                    timeSlotMarkups: timeSlotMarkup ? [timeSlotMarkup] : [],
                    activityId: activityId,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );
            await onHandleSubmit(timeSlotIndex, timeSlotMarkup);
            setUpdateProfileLoader(false);
            setIsModalOpen(false);
        } catch (e) {
            console.log(e);
        }
    };

    const handleUpdateAll = async (timeSlotMarkup, timeSlotIndex) => {
        try {
            setUpdateAllLoader(true);
            const response = await axios.post(
                `/profile/update-all-b2b-profile-activity/${profile._id}`,
                {
                    ...data,
                    timeSlotMarkups: timeSlotMarkup ? [timeSlotMarkup] : [],
                    activityId: activityId,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );
            await onHandleSubmit(timeSlotIndex, timeSlotMarkup);
            setIsModalOpen(false);
            setUpdateAllLoader(false);
        } catch (e) {
            console.log(e);
        }
    };

    const handleUpdateSelected = async (data) => {
        try {
            // e.preventDefault();

            if (data) {
                setEditingSlotForm2(data);
            }
            setUpdateSelectedModal(true);
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <>
            <tr
                className={
                    "border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9] " +
                    (data?.hasTimeBasedMarkup ? "cursor-pointer" : "")
                }
                onClick={() => setExpanded(!expanded)}
            >
                {" "}
                <td className="p-3 "> {index + 1} </td>
                <td className="p-3 "> {profile.name} </td>
                {!data?.hasTimeBasedMarkup && (
                    <>
                        {" "}
                        {isModalOpen ? (
                            <td className="p-3">
                                <select
                                    name="adultMarkupType"
                                    value={data?.adultMarkupType || ""}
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
                                    {data?.adultMarkupType
                                        ? data.adultMarkupType
                                        : "N/A"}{" "}
                                </span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <input
                                    type="number"
                                    name="adultMarkup"
                                    value={data?.adultMarkup || ""}
                                    onChange={handleChange}
                                    className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                />
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>{data?.adultMarkup ?? "N/A"}</span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <select
                                    name="childMarkupType"
                                    value={data?.childMarkupType || ""}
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
                                    {data?.childMarkupType
                                        ? data.childMarkupType
                                        : "N/A"}{" "}
                                </span>
                            </td>
                        )}
                        {isModalOpen ? (
                            <td className="p-3">
                                <input
                                    type="number"
                                    name="childMarkup"
                                    value={data?.childMarkup || ""}
                                    onChange={handleChange}
                                    className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                                />
                            </td>
                        ) : (
                            <td className="p-3 capitalize">
                                <span>{data?.childMarkup ?? "N/A"}</span>
                            </td>
                        )}
                    </>
                )}
                {data?.hasTimeBasedMarkup && (
                    <>
                        {" "}
                        <td className="p-3 capitalize"></td>
                        <td className="p-3 capitalize"></td>
                        <td className="p-3 capitalize"></td>
                        <td className="p-3 capitalize">Time based</td>
                    </>
                )}
                {isModalOpen ? (
                    <>
                        <td
                            className="p-3 "
                            // onClick={onHandleSubmit}
                        >
                            <button
                                className="w-[150px] bg-green-500 ml-3"
                                onClick={(e) => {
                                    handleUpdateProfile();
                                }}
                            >
                                {updateProfileLoader ? (
                                    <BtnLoader />
                                ) : (
                                    "Update Profile"
                                )}
                            </button>
                            <button
                                className="w-[150px] bg-green-500 ml-3"
                                onClick={(e) => {
                                    handleUpdateSelected();
                                }}
                            >
                                Update Selected{" "}
                            </button>
                            <button
                                className="w-[100px] bg-green-500 ml-3"
                                onClick={(e) => {
                                    handleUpdateAll();
                                }}
                            >
                                {updateAllLoader ? <BtnLoader /> : "Update All"}
                            </button>
                            <button
                                className="bg-white text-red-500 ml-3"
                                onClick={(e) => {
                                    setIsModalOpen(false);
                                }}
                            >
                                <MdClose />
                            </button>
                        </td>
                    </>
                ) : data?.hasTimeBasedMarkup ? (
                    <td className="p-3 capitalize">
                        {expanded ? <FaAngleUp /> : <FaAngleDown />}
                    </td>
                ) : (
                    <td className="p-3" onClick={onHandleEdit}>
                        <button className="w-[50px]">Edit </button>
                    </td>
                )}
            </tr>
            {expanded && data?.hasTimeBasedMarkup
                ? (data?.timeSlotMarkups || []).map((ts, i) => {
                      return (
                          <tr
                              key={i}
                              className={`border-b border-tableBorderColor text-textColor`}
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

                              <td className="p-3">
                                  {editingSlotIndex === i ? (
                                      <select
                                          name="adultMarkupType"
                                          value={
                                              editingSlotForm.adultMarkup
                                                  ?.markupType || ""
                                          }
                                          onChange={(r) =>
                                              handleSlotChange(r, i)
                                          }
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
                                      <div>
                                          {" "}
                                          <button
                                              className="w-[150px] bg-green-500 ml-3"
                                              onClick={() =>
                                                  handleSaveSlot(
                                                      i,
                                                      handleUpdateProfile,
                                                  )
                                              }
                                          >
                                              {updateProfileLoader ? (
                                                  <BtnLoader />
                                              ) : (
                                                  "Update Profile"
                                              )}
                                          </button>
                                          <button
                                              className="w-[150px] bg-green-500 ml-3"
                                              onClick={() =>
                                                  handleSaveSlot(
                                                      i,
                                                      handleUpdateSelected,
                                                  )
                                              }
                                          >
                                              Update Selected{" "}
                                          </button>
                                          <button
                                              className="w-[100px] bg-green-500 ml-3"
                                              onClick={() =>
                                                  handleSaveSlot(
                                                      i,
                                                      handleUpdateAll,
                                                  )
                                              }
                                          >
                                              {updateAllLoader ? (
                                                  <BtnLoader />
                                              ) : (
                                                  "Update All"
                                              )}
                                          </button>
                                          <button
                                              className="bg-white text-red-500 ml-3"
                                              onClick={(e) => {
                                                  handleCancelSlot();
                                              }}
                                          >
                                              <MdClose />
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
            {updateSelectedModal && (
                <ResellerSelectionActivityModal
                    profileId={data.profileId}
                    setIsModalOpen={setIsModalOpen}
                    setUpdateSelectedModal={setUpdateSelectedModal}
                    adultMarkup={data.adultMarkup}
                    adultMarkupType={data.adultMarkupType}
                    childMarkup={data.childMarkup}
                    childMarkupType={data.childMarkupType}
                    timeSlotMarkups={[editingSlotForm2]}
                />
            )}
        </>
    );
}
