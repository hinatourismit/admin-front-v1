import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

import axios from "../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    PageLoader,
    SelectDropdown,
} from "../../components";
import DisplayTag from "../../components/DisplayTag";

export default function UpdateAccountGroupElementPage() {
    const [data, setData] = useState({
        name: "",
        type: "pl",
    });
    const [isPageLoading, setIsPageLoading] = useState(true);
    const { id } = useParams();

    const [groups, setGroups] = useState([]);
    const [initalGroup, setInitalGroups] = useState([]);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const types = [
        {
            name: "pl",
        },
        {
            name: "bs",
        },
    ];

    const { jwtToken } = useSelector((state) => state.admin);
    const { countries } = useSelector((state) => state.general);
    const navigate = useNavigate();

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

            await axios.patch(
                `/account/group-elements/update/${id}`,
                { ...data, groups },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate("/accounts/group-elements");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const getAllGroups = async (e) => {
        try {
            setIsLoading(true);
            setError("");
            let response = await axios.get(
                "/account/group/all/list",

                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setInitalGroups(response.data);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };
    const removeElement = (key, index) => {
        try {
            setGroups((prev) => {
                return prev.filter((_, ind) => ind !== index);
            });
        } catch (err) {
            console.log(err);
        }
    };

    const fetchData = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(
                `/account/group-elements/single/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const { name, groups, type } = response.data;
            setData((prev) => {
                return {
                    ...prev,
                    name,
                    type,
                };
            });

            setGroups(groups);
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        getAllGroups();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">EDIT ACCOUNT ELEMENT</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/accounts/group-element"
                        className="text-textColor"
                    >
                        Account Group Element{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Edit</span>
                </div>
            </div>{" "}
            {isPageLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded p-6 shadow-sm">
                        <form action="" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="">
                                        Account Element Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter account element name"
                                        name="name"
                                        value={data.name || ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>{" "}
                                <div>
                                    <label htmlFor="">Select Sheet *</label>
                                    <SelectDropdown
                                        data={types}
                                        valueName={"name"}
                                        displayName={"name"}
                                        placeholder={"Select Sheet"}
                                        selectedData={data.type}
                                        setSelectedData={(val) => {
                                            setData((prev) => {
                                                return {
                                                    ...prev,
                                                    ["type"]: val,
                                                };
                                            });
                                        }}
                                    />
                                </div>{" "}
                            </div>
                            <div className="mt-5">
                                <label htmlFor="">Groups</label>

                                <MultipleSelectDropdown
                                    data={initalGroup}
                                    displayName={"name"}
                                    valueName={"_id"}
                                    selectedData={groups || []}
                                    setSelectedData={(selAccess) => {
                                        setGroups(selAccess);
                                    }}
                                    // randomIndex={"attractions"}
                                />
                                <DisplayTag
                                    data={groups}
                                    arrayItems={initalGroup}
                                    removeFunction={removeElement}
                                    product={"Element"}
                                />
                            </div>

                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                <button
                                    className="bg-slate-300 text-textColor px-[15px]"
                                    type="button"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancel
                                </button>
                                <button className="w-[120px]">
                                    {isLoading ? <BtnLoader /> : "Edit"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
