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

export default function EditAccountGroupPage() {
    const [data, setData] = useState({
        name: "",
        shortCode: "",
        drCr: "",
        type: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isPageLoading, setIsPageLoading] = useState(true);
    const types = [
        {
            name: "pl",
        },
        {
            name: "bs",
        },
    ];

    const [enums, setEnums] = useState([
        { name: "debit" },
        { name: "credit" },
    ]);
    const { jwtToken } = useSelector((state) => state.admin);
    const { countries } = useSelector((state) => state.general);
    const navigate = useNavigate();
    const { id } = useParams();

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

            await axios.patch(`/account/group/update/${id}`, data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setIsLoading(false);
            navigate("/accounts/group");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchAirports = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(`/account/group/single/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const { name, shortCode, drCr, type } = response.data;
            setData((prev) => {
                return {
                    ...prev,
                    name,
                    shortCode,
                    drCr,
                    type,
                };
            });
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAirports();
    }, []);

    const handleAccessChange = (selectedData) => {
        setData((prev) => {
            return { ...prev, access: selectedData };
        });
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">EDIT ACCOUNT GROUP</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/account/Group" className="text-textColor">
                        Account Group{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>
                        {id?.slice(0, 3)}...{id?.slice(-3)}{" "}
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
                        <form action="" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="">Account Group Name</label>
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
                                        Account Short Code{" "}
                                    </label>
                                    <input
                                        className="capitalize"
                                        type="text"
                                        placeholder="Enter Short Code"
                                        name="shortCode"
                                        value={data.shortCode || ""}
                                        onChange={handleChange}
                                        autoCapitalize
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
                                <div>
                                    <label htmlFor="">Select Drcr *</label>
                                    <SelectDropdown
                                        data={enums}
                                        valueName={"name"}
                                        displayName={"name"}
                                        placeholder={"Select DrCr"}
                                        selectedData={data.drCr}
                                        setSelectedData={(val) => {
                                            setData((prev) => {
                                                return {
                                                    ...prev,
                                                    ["drCr"]: val,
                                                };
                                            });
                                        }}
                                    />
                                </div>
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
                                <button className="w-[130px]">
                                    {isLoading ? <BtnLoader /> : "Update "}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
