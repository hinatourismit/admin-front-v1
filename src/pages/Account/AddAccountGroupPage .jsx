import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import axios from "../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    SelectDropdown,
} from "../../components";

export default function AddAccountGroupPage() {
    const [data, setData] = useState({
        name: "",
        shortCode: "",
        drCr: "",
        type: "",
    });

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

    const handleAccessChange = (selectedData) => {
        setData((prev) => {
            return { ...prev, access: selectedData };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.post("/account/group/add", data, {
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

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">ADD ACCOUNT GROUP</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/accounts/Group" className="text-textColor">
                        Account Group{" "}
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
                                <label htmlFor="">Account Group Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter account Group name"
                                    name="name"
                                    value={data.name || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="">
                                    Account Group Short Code{" "}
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
