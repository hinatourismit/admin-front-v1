import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import axios from "../../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    SelectDropdown,
} from "../../../components";
import DisplayTag from "../../../components/DisplayTag";
import { useHandleClickOutside } from "../../../hooks";

export default function AddApproveMarkupModal({
    setIsModalOpen,
    setStatus,
    status,
    resellerId,
}) {
    const [data, setData] = useState({
        profileId: "",
        isActive: false,
        a2as: [],
        hotels: [],
        fligths: [],
        quotations: [],
        attractions: [],
        visas: [],
        categories: [],
    });
    const [selectedSection, setSelectedSection] = useState("-markup");
    const [profiles, setProfiles] = useState([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [categories, setCategories] = useState([]);
    const [groups, setGroups] = useState([]);
    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => {
        setIsModalOpen(false);
    });
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const sections = {
        "-markup": "Add Profile Markup",
        "-sales-representative": "Add Sales Representative",
        "-chart-categories": "Add Chart Account Categories",
    };
    const fetchProfiles = async () => {
        try {
            const response = await axios.get(`/profile/get-all-profiles`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setProfiles(response?.data);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                "/account/chart/categories/all?skip=0&limit=0",
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setCategories(response?.data?.accountCategories);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchAdmins = async () => {
        try {
            const response = await axios.get(`/access/admins`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const groups = await axios.get(`/access/group/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setGroups(groups.data);

            console.log(response, "response");
            setAdmins(response.data.admins);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchProfiles();
        fetchAdmins();
        fetchCategories();
    }, [id]);

    const removeElement = (key, index) => {
        try {
            setData((prev) => {
                return {
                    ...prev,
                    [key]: prev[key].filter((_, ind) => ind !== index),
                };
            });
        } catch (err) {
            console.log(err);
        }
    };

    const handleStatusChange = async (status, e) => {
        try {
            e.preventDefault();

            setIsLoading(true);
            await axios.patch(
                `/resellers/update/${resellerId}/status`,
                { status, ...data },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setStatus(status);
            setIsLoading(false);
            setIsModalOpen(false);
        } catch (err) {
            setIsLoading(false);

            console.log(err);
        }
    };

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleAccessChange = (selectedData, module) => {
        setData((prev) => {
            return { ...prev, [module]: selectedData };
        });
    };

    const handleCheckBoxChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target?.checked };
        });
    };

    const setPresetData = (id) => {
        try {
            const findGroup = groups?.find((group) => group._id == id);

            setData((prev) => {
                return {
                    ...prev,
                    a2as: findGroup?.a2as || [],
                    hotels: findGroup?.hotels || [],
                    fligths: findGroup?.flihts || [],
                    quotations: findGroup?.quotations || [],
                    attractions: findGroup?.attractions || [],
                    visas: findGroup?.visas || [],
                };
            });
        } catch (err) {}
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[900px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <form action="" onSubmit={(e) => handleStatusChange("ok", e)}>
                    <>
                        <div className="flex items-center justify-between border-b p-4">
                            <h2 className="font-medium">
                                {sections[selectedSection]}
                            </h2>
                            <button
                                className="h-auto bg-transparent text-textColor text-xl"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <MdClose />
                            </button>
                        </div>
                        <div className="p-4">
                            <div
                                className={
                                    selectedSection === "-markup"
                                        ? "block"
                                        : "hidden"
                                }
                            >
                                <label htmlFor="">Profiles *</label>
                                <select
                                    name="profileId"
                                    value={data?.profileId || ""}
                                    onChange={handleChange}
                                    id=""
                                >
                                    <option value="" hidden>
                                        Select Profile Type
                                    </option>
                                    {profiles.map((profile) => (
                                        <option value={profile._id}>
                                            {profile.name}
                                        </option>
                                    ))}
                                </select>
                            </div>{" "}
                            <div
                                className={
                                    selectedSection === "-sales-representative"
                                        ? "block"
                                        : "hidden"
                                }
                            >
                                {" "}
                                <div className="grid grid-cols-3 gap-4 pt-2">
                                    <div className="flex items-center gap-5">
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            checked={data?.isActive || false}
                                            onChange={handleCheckBoxChange}
                                            className="w-[17px] h-[17px]"
                                            id="isActive"
                                        />
                                        <label
                                            htmlFor="isActive"
                                            className="mb-0"
                                        >
                                            Is Active
                                        </label>
                                    </div>
                                    {data?.isActive && (
                                        <div className="flex items-center gap-5">
                                            <label htmlFor="">
                                                Select Group
                                            </label>
                                            <SelectDropdown
                                                data={groups}
                                                valueName={"_id"}
                                                displayName={"name"}
                                                placeholder="Select Group"
                                                selectedData={data.group || ""}
                                                setSelectedData={(val) => {
                                                    setPresetData(val);
                                                }}
                                                // bracketValue={"chainCode"}
                                                // disabled={!isEditPermission}
                                            />
                                        </div>
                                    )}
                                </div>
                                {data?.isActive && (
                                    <>
                                        <div className="grid grid-cols-3 gap-4 pt-2">
                                            <div>
                                                <label htmlFor="">
                                                    Attraction
                                                </label>

                                                <MultipleSelectDropdown
                                                    data={admins}
                                                    displayName={"name"}
                                                    valueName={"_id"}
                                                    selectedData={
                                                        data?.attractions
                                                    }
                                                    setSelectedData={(
                                                        selAccess
                                                    ) => {
                                                        handleAccessChange(
                                                            selAccess,
                                                            "attractions"
                                                        );
                                                    }}
                                                    randomIndex={"attractions"}
                                                />
                                                <DisplayTag
                                                    data={data.attractions}
                                                    arrayItems={admins}
                                                    removeFunction={
                                                        removeElement
                                                    }
                                                    product={"attractions"}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="">A2a</label>

                                                <MultipleSelectDropdown
                                                    data={admins}
                                                    displayName={"name"}
                                                    valueName={"_id"}
                                                    selectedData={data?.a2as}
                                                    setSelectedData={(
                                                        selAccess
                                                    ) => {
                                                        handleAccessChange(
                                                            selAccess,
                                                            "a2as"
                                                        );
                                                    }}
                                                    randomIndex={"a2as"}
                                                />
                                                <DisplayTag
                                                    data={data.a2as}
                                                    arrayItems={admins}
                                                    removeFunction={
                                                        removeElement
                                                    }
                                                    product={"a2as"}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="">Hotel</label>

                                                <MultipleSelectDropdown
                                                    data={admins}
                                                    displayName={"name"}
                                                    valueName={"_id"}
                                                    selectedData={data?.hotels}
                                                    setSelectedData={(
                                                        selAccess
                                                    ) => {
                                                        handleAccessChange(
                                                            selAccess,
                                                            "hotels"
                                                        );
                                                    }}
                                                    randomIndex={"hotels"}
                                                />
                                                <DisplayTag
                                                    data={data.hotels}
                                                    arrayItems={admins}
                                                    removeFunction={
                                                        removeElement
                                                    }
                                                    product={"hotels"}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="">Flight</label>

                                                <MultipleSelectDropdown
                                                    data={admins}
                                                    displayName={"name"}
                                                    valueName={"_id"}
                                                    selectedData={data?.fligths}
                                                    setSelectedData={(
                                                        selAccess
                                                    ) => {
                                                        handleAccessChange(
                                                            selAccess,
                                                            "fligths"
                                                        );
                                                    }}
                                                    randomIndex={"fligths"}
                                                />
                                                <DisplayTag
                                                    data={data?.fligths}
                                                    arrayItems={admins}
                                                    removeFunction={
                                                        removeElement
                                                    }
                                                    product={"fligths"}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="">
                                                    Quotation
                                                </label>

                                                <MultipleSelectDropdown
                                                    data={admins}
                                                    displayName={"name"}
                                                    valueName={"_id"}
                                                    selectedData={
                                                        data?.quotations
                                                    }
                                                    setSelectedData={(
                                                        selAccess
                                                    ) => {
                                                        handleAccessChange(
                                                            selAccess,
                                                            "quotations"
                                                        );
                                                    }}
                                                    randomIndex={"quotations"}
                                                />
                                                <DisplayTag
                                                    data={data?.quotations}
                                                    arrayItems={admins}
                                                    removeFunction={
                                                        removeElement
                                                    }
                                                    product={"quotations"}
                                                />
                                            </div>{" "}
                                            <div>
                                                <label htmlFor="">Visa</label>

                                                <MultipleSelectDropdown
                                                    data={admins}
                                                    displayName={"name"}
                                                    valueName={"_id"}
                                                    selectedData={data?.visas}
                                                    setSelectedData={(
                                                        selAccess
                                                    ) => {
                                                        handleAccessChange(
                                                            selAccess,
                                                            "visas"
                                                        );
                                                    }}
                                                    randomIndex={"visas"}
                                                />
                                                <DisplayTag
                                                    data={data?.visas}
                                                    arrayItems={admins}
                                                    removeFunction={
                                                        removeElement
                                                    }
                                                    product={"visas"}
                                                />
                                            </div>{" "}
                                        </div>
                                    </>
                                )}
                            </div>
                            <div
                                className={
                                    selectedSection === "-chart-categories"
                                        ? "block"
                                        : "hidden"
                                }
                            >
                                {" "}
                                <div className="grid grid-cols-3 gap-4 pt-2">
                                    <div>
                                        <label htmlFor="">
                                            Chart Of Account Categories
                                        </label>

                                        <MultipleSelectDropdown
                                            data={categories}
                                            displayName={"categoryName"}
                                            valueName={"_id"}
                                            selectedData={data?.categories}
                                            isForModal={true}
                                            setSelectedData={(selAccess) => {
                                                handleAccessChange(
                                                    selAccess,
                                                    "categories"
                                                );
                                            }}
                                            randomIndex={"categories"}
                                        />
                                        <DisplayTag
                                            data={data.categories}
                                            arrayItems={categories}
                                            removeFunction={removeElement}
                                            product={"categories"}
                                            displayName={"categoryName"}
                                        />
                                    </div>
                                </div>
                            </div>
                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                {selectedSection === "-markup" && (
                                    <>
                                        <button
                                            className="bg-slate-300 text-textColor px-[15px]"
                                            type="button"
                                            onClick={() =>
                                                setIsModalOpen(false)
                                            }
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            className="w-[100px]"
                                            onClick={() =>
                                                setSelectedSection(
                                                    "-sales-representative"
                                                )
                                            }
                                        >
                                            Next
                                        </button>
                                    </>
                                )}
                                {selectedSection ===
                                    "-sales-representative" && (
                                    <>
                                        <button
                                            className="bg-slate-300 text-textColor px-[15px]"
                                            type="button"
                                            onClick={() =>
                                                setSelectedSection("-markup")
                                            }
                                        >
                                            Back
                                        </button>

                                        <button
                                            className="w-[100px]"
                                            onClick={() =>
                                                setSelectedSection(
                                                    "-chart-categories"
                                                )
                                            }
                                        >
                                            Next
                                        </button>
                                    </>
                                )}
                                {selectedSection === "-chart-categories" && (
                                    <>
                                        <button
                                            className="bg-slate-300 text-textColor px-[15px]"
                                            type="button"
                                            onClick={() =>
                                                setSelectedSection(
                                                    "-sales-representative"
                                                )
                                            }
                                        >
                                            Back
                                        </button>

                                        <button
                                            className="w-[160px]"
                                            onClick={(e) =>
                                                handleStatusChange("ok", e)
                                            }
                                        >
                                            {isLoading ? (
                                                <BtnLoader />
                                            ) : (
                                                "Submit"
                                            )}
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </>
                </form>
            </div>
        </div>
    );
}
