import React, { useEffect, useState } from "react";
import {
    Link,
    useNavigate,
    useParams,
    useSearchParams,
} from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    PageLoader,
    Pagination,
    SelectDropdown,
} from "../../components";
import { ResellersTableRow } from "../../features/Resellers";
import DisplayTag from "../../components/DisplayTag";

export default function SingleResellerAdminAccessPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [error, setError] = useState("");
    const [admins, setAdmins] = useState([]);
    const [data, setData] = useState({
        a2as: [],
        hotels: [],
        fligths: [],
        quotations: [],
        attractions: [],
        visas: [],
    });
    const [groups, setGroups] = useState([]);

    const navigate = useNavigate();
    const { id } = useParams();

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchAdmins = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(`/access/admins`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const groups = await axios.get(`/access/group/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setGroups(groups.data);
            setAdmins(response.data.admins);
            setIsPageLoading(false);
        } catch (err) {
            setIsPageLoading(false);

            console.log(err);
        }
    };

    const fetchAdminAccess = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(`/access/b2b/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const { a2as, hotels, attractions, quotations, visas, fligths } =
                response.data.adminAccess;

            setData({ a2as, hotels, attractions, quotations, visas, fligths });

            setIsPageLoading(false);
        } catch (err) {
            setIsPageLoading(false);

            console.log(err);
        }
    };

    useEffect(() => {
        fetchAdminAccess();
        fetchAdmins();
    }, []);

    const handleAccessChange = (selectedData, module) => {
        setData((prev) => {
            return { ...prev, [module]: selectedData };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.patch(`/access/update/${id}`, data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setIsLoading(false);
            navigate(`/b2b/${id}/details`);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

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

    const setPresetData = (id) => {
        try {
            const findGroup = groups?.find((group) => group._id == id);

            setData((prev) => {
                return {
                    ...prev,
                    a2as: findGroup?.a2as || [],
                    hotels: findGroup?.hotels || [],
                    fligths: findGroup?.fligths || [],
                    quotations: findGroup?.quotations || [],
                    attractions: findGroup?.attractions || [],
                    visas: findGroup?.visas || [],
                };
            });
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="p-4">
            <div className="overflow-x-auto">
                {isPageLoading ? (
                    <PageLoader />
                ) : (
                    <div className="bg-white rounded p-6 shadow-sm">
                        <form action="" onSubmit={handleSubmit}>
                            {" "}
                            <div>
                                <h2 className="font-[600] text-lg mb-3">
                                    Sales Representatives{" "}
                                </h2>
                                <div className="flex items-center gap-5">
                                    <label htmlFor="">Select Group</label>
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
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label htmlFor="">Attraction</label>

                                        <MultipleSelectDropdown
                                            data={admins}
                                            displayName={"name"}
                                            valueName={"_id"}
                                            selectedData={data?.attractions}
                                            setSelectedData={(selAccess) => {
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
                                            removeFunction={removeElement}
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
                                            setSelectedData={(selAccess) => {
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
                                            removeFunction={removeElement}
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
                                            setSelectedData={(selAccess) => {
                                                handleAccessChange(
                                                    selAccess,
                                                    "hotels"
                                                );
                                            }}
                                            randomIndex={"hotels"}
                                        />{" "}
                                        <DisplayTag
                                            data={data.hotels}
                                            arrayItems={admins}
                                            removeFunction={removeElement}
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
                                            setSelectedData={(selAccess) => {
                                                handleAccessChange(
                                                    selAccess,
                                                    "fligths"
                                                );
                                            }}
                                            randomIndex={"fligths"}
                                        />{" "}
                                        <DisplayTag
                                            data={data?.fligths}
                                            arrayItems={admins}
                                            removeFunction={removeElement}
                                            product={"fligths"}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Quotation</label>
                                        <MultipleSelectDropdown
                                            data={admins}
                                            displayName={"name"}
                                            valueName={"_id"}
                                            selectedData={data?.quotations}
                                            setSelectedData={(selAccess) => {
                                                handleAccessChange(
                                                    selAccess,
                                                    "quotations"
                                                );
                                            }}
                                            randomIndex={"quotations"}
                                        />{" "}
                                        <DisplayTag
                                            data={data?.quotations}
                                            arrayItems={admins}
                                            removeFunction={removeElement}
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
                                            setSelectedData={(selAccess) => {
                                                handleAccessChange(
                                                    selAccess,
                                                    "visas"
                                                );
                                            }}
                                            randomIndex={"visas"}
                                        />{" "}
                                        <DisplayTag
                                            data={data?.visas}
                                            arrayItems={admins}
                                            removeFunction={removeElement}
                                            product={"visas"}
                                        />
                                    </div>{" "}
                                </div>
                                <div className="mt-4 flex items-center justify-end gap-[12px]">
                                    <button
                                        className="bg-slate-300 text-textColor px-[15px]"
                                        type="button"
                                        onClick={() => navigate(-1)}
                                    >
                                        Cancel
                                    </button>
                                    <button className="w-[120px]">
                                        {isLoading ? <BtnLoader /> : "Update"}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
