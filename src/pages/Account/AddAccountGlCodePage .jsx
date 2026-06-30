import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import axios from "../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    SelectDropdown,
} from "../../components";

export default function AddAccountGlCodePage() {
    const [data, setData] = useState({
        name: "",
        natureId: "",
        headId: "",
        groupId: "",
        type: "",
        shortCode: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [heads, setHeads] = useState([]);
    const [natures, setNatures] = useState([]);
    const [groups, setGroups] = useState([]);
    const [enums, setEnums] = useState([
        { name: "debit" },
        { name: "credit" },
        { name: "inventory" },
    ]);

    const { jwtToken } = useSelector((state) => state.admin);
    const { countries } = useSelector((state) => state.general);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const fetchData = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(`/account/head/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setHeads(response.data);

            const response2 = await axios.get(`/account/nature/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setNatures(response2.data);

            const response3 = await axios.get(`/account/group/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setGroups(response3.data);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.post("/account/gl-code/add", data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setIsLoading(false);
            navigate("/accounts/gl-code");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const shortCodeChange = () => {
        try {
            const head = heads.find((head) => head._id === data.headId);
            const nature = natures.find((nat) => nat._id === data.natureId);
            const randomNumber = Math.floor(Math.random() * 9000) + 1000;
            const group = groups.find((g) => g._id === data.groupId);

            setData((prev) => ({
                ...prev,
                shortCode: `${head?.shortCode}-${nature?.shortCode}-${
                    group?.shortCode
                }-${
                    data.type === "debit"
                        ? "DR"
                        : data.type === "credit"
                        ? "CR"
                        : "IN"
                }-${randomNumber}`,
            }));
        } catch (err) {}
    };

    useEffect(() => {
        shortCodeChange();
    }, [data?.headId, data?.natureId, data?.type, data?.groupId]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">ADD ACCOUNT GLCODE</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/accounts/gl-code" className="text-textColor">
                        Account GlCode{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Add</span>
                </div>
            </div>
            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    <form action="" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label htmlFor="">Account Gl Code Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter account GlCode name"
                                    name="name"
                                    value={data.name || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">Select Head *</label>
                                <SelectDropdown
                                    data={heads}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select Head"}
                                    selectedData={data.headId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["headId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Select Nature *</label>
                                <SelectDropdown
                                    data={natures}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select Head"}
                                    selectedData={data.natureId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["natureId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Select Group *</label>
                                <SelectDropdown
                                    data={groups}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select Group"}
                                    selectedData={data.groupId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["groupId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Select Debit /Credit *</label>
                                <SelectDropdown
                                    data={enums}
                                    valueName={"name"}
                                    displayName={"name"}
                                    placeholder={"Select Enum"}
                                    selectedData={data?.type}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["type"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Account Gl Code </label>
                                <input
                                    className="capitalize"
                                    type="text"
                                    placeholder="Enter Short Code"
                                    name="shortCode"
                                    value={data?.shortCode || ""}
                                    onChange={handleChange}
                                    autoCapitalize
                                    required
                                />
                            </div>
                            {/* <SelectDropdown
                                data={filteredData}
                                valueName={"_id"}
                                displayName={"name"}
                                placeholder={"Select Amenity"}
                                selectedData={selectedAmenity._id}
                                setSelectedData={(val) => {
                                    setSelectedAmenity(
                                        amenities?.find(
                                            (item) => item._id === val
                                        )
                                    );
                                }}
                            /> */}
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
                                {isLoading ? <BtnLoader /> : "Add"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
