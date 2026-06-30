import React, { useEffect, useState } from "react";
import axios from "../../../axios";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "../../../utils/toast";
import {
    BtnLoader,
    MultipleSelectDropdown,
    SelectDropdown,
    Toggle,
} from "../../../components";

export default function AddUpdateAlertChannel() {
    const [allRoles, setAllRoles] = useState([]);
    const [types, setTypes] = useState([]);
    const [form, setForm] = useState({
        type: "",
        isActive: true,
        templates: [],
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);
    const { id } = useParams();

    const navigate = useNavigate();

    const fetchRoles = async () => {
        try {
            try {
                const response = await axios.get(`/roles/all/role-names`, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });
                setAllRoles(response?.data || []);
            } catch (err) {
                console.log(err);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const fetchTypes = async () => {
        try {
            try {
                const response = await axios.get(`alert/channels/types`, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });
                setTypes(response?.data || []);
            } catch (err) {
                console.log(err);
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchRoles();
        fetchTypes();
        if (id) {
            axios
                .get(`/alert/channels/single/${id}`, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                })
                .then((res) => {
                    res.data &&
                        setForm({
                            type: res.data.type,
                            isActive: res.data.isActive,
                            templates:
                                res.data.templates?.map((t) => ({
                                    action: t.action,
                                    isActive: t.isActive || false,
                                    // title: t.title,
                                    // message: t.message,
                                    roles: t.roles,
                                })) || [],
                        });
                })
                .catch((err) => {
                    console.error("Error fetching alert channel:", err);
                    toast.error("Failed to fetch alert channel");
                });
        }
    }, []);

    const save = async () => {
        try {
            setLoading(true);
            if (!id) {
                await axios.post("/alert/channels/upsert", form, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });

                toast.success("Alert Channel added successfully");
            } else {
                await axios.put(`/alert/channels/${id}`, form, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });
                toast.success("Alert Channel updated successfully");
            }
            navigate("/alert/channels");
        } catch (error) {
            console.error("Error saving alert channel:", error);
            setError(
                error?.response?.data?.error ||
                    "Something went wrong, Try again"
            );
            toast.error("Failed to save alert channel");
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Alert Channel
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/visa" className="text-textColor">
                        Alert Channel{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>{id ? "Edit" : "Add"}</span>
                </div>
            </div>
            <div className="p-6">
                <div>
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">
                                {id
                                    ? "Edit Alert Channel"
                                    : "Add Alert Channel"}{" "}
                            </h1>
                        </div>
                        <div className="p-6">
                            {id && !form.type ? (
                                <BtnLoader />
                            ) : (
                                <div className="grid grid-cols-1 gap-4">
                                    {/* Type */}
                                    <div>
                                        <label htmlFor="">Event Type *</label>
                                        <SelectDropdown
                                            data={types}
                                            valueName={"type"}
                                            displayName={"displayName"}
                                            placeholder="Select Type"
                                            selectedData={form.type || ""}
                                            setSelectedData={(val) => {
                                                setForm((f) => ({
                                                    ...f,
                                                    type: val,
                                                }));
                                            }}
                                        />
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <label htmlFor="">Active</label>
                                        <Toggle
                                            onChange={(e) =>
                                                setForm((f) => {
                                                    return {
                                                        ...f,
                                                        isActive:
                                                            e.target.checked,
                                                    };
                                                })
                                            }
                                            value={form.isActive || false}
                                        />
                                    </div>

                                    {/* Templates (actions) */}
                                    <div>
                                        <label htmlFor="">
                                            Event Templates *
                                        </label>
                                        {form.templates?.map((tpl, idx) => (
                                            <div
                                                key={idx}
                                                className="border p-3 rounded mb-2"
                                            >
                                                {/* Remove button */}
                                                <div className="flex justify-between items-center gap-4">
                                                    <div className="flex justify-between items-center gap-4">
                                                        <label htmlFor="">
                                                            Active
                                                        </label>
                                                        <Toggle
                                                            onChange={(e) =>
                                                                setForm((f) => {
                                                                    const templates =
                                                                        [
                                                                            ...f.templates,
                                                                        ];
                                                                    templates[
                                                                        idx
                                                                    ].isActive =
                                                                        e.target.checked;
                                                                    return {
                                                                        ...f,
                                                                        templates,
                                                                    };
                                                                })
                                                            }
                                                            value={
                                                                tpl.isActive ||
                                                                false
                                                            }
                                                        />
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="text-red-500 hover:text-red-700 mr-1"
                                                        onClick={() =>
                                                            setForm((f) => {
                                                                const templates =
                                                                    [
                                                                        ...f.templates,
                                                                    ];
                                                                templates.splice(
                                                                    idx,
                                                                    1
                                                                ); // remove this template
                                                                return {
                                                                    ...f,
                                                                    templates,
                                                                };
                                                            })
                                                        }
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                                <div className="mt-2">
                                                    <label>Action *</label>
                                                    <SelectDropdown
                                                        data={
                                                            types.find(
                                                                (t) =>
                                                                    t.type ===
                                                                    form.type
                                                            )?.actions || []
                                                        }
                                                        valueName={"action"}
                                                        displayName={"action"}
                                                        placeholder="Select Action"
                                                        selectedData={
                                                            tpl.action || ""
                                                        }
                                                        setSelectedData={(
                                                            val
                                                        ) => {
                                                            let isDuplicate = false;
                                                            form.templates.forEach(
                                                                (t) =>
                                                                    t.action ===
                                                                        val &&
                                                                    (isDuplicate = true)
                                                            );
                                                            if (isDuplicate) {
                                                                return toast.warning(
                                                                    "Action already selected in another template"
                                                                );
                                                            } else {
                                                                setForm((f) => {
                                                                    const templates =
                                                                        [
                                                                            ...f.templates,
                                                                        ];
                                                                    templates[
                                                                        idx
                                                                    ].action =
                                                                        val;
                                                                    return {
                                                                        ...f,
                                                                        templates,
                                                                    };
                                                                });
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                {/* 
                                            <div className="mt-2">
                                                <label>Title *</label>
                                                <input
                                                    className="w-full border rounded p-2"
                                                    placeholder="Notification title"
                                                    value={tpl.title}
                                                    onChange={(e) =>
                                                        setForm((f) => {
                                                            const templates = [
                                                                ...f.templates,
                                                            ];
                                                            templates[
                                                                idx
                                                            ].title =
                                                                e.target.value;
                                                            return {
                                                                ...f,
                                                                templates,
                                                            };
                                                        })
                                                    }
                                                />
                                            </div> */}

                                                {/* <div className="mt-2">
                                                <label>Message *</label>
                                                <textarea
                                                    className="w-full border rounded p-2"
                                                    placeholder="Notification message"
                                                    value={tpl.message}
                                                    onChange={(e) =>
                                                        setForm((f) => {
                                                            const templates = [
                                                                ...f.templates,
                                                            ];
                                                            templates[
                                                                idx
                                                            ].message =
                                                                e.target.value;
                                                            return {
                                                                ...f,
                                                                templates,
                                                            };
                                                        })
                                                    }
                                                />
                                            </div> */}

                                                <div className="mt-2">
                                                    <label>Roles *</label>
                                                    <MultipleSelectDropdown
                                                        data={allRoles}
                                                        valueName={"_id"}
                                                        displayName={"roleName"}
                                                        selectedData={tpl.roles}
                                                        setSelectedData={(
                                                            selRoles
                                                        ) => {
                                                            setForm((f) => {
                                                                const templates =
                                                                    [
                                                                        ...f.templates,
                                                                    ];
                                                                templates[
                                                                    idx
                                                                ].roles =
                                                                    selRoles;
                                                                return {
                                                                    ...f,
                                                                    templates,
                                                                };
                                                            });
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ))}

                                        <button
                                            disabled={!form.type}
                                            className="mt-2 px-3 py-2"
                                            onClick={() =>
                                                setForm((f) => ({
                                                    ...f,
                                                    templates: [
                                                        ...(f.templates || []),
                                                        {
                                                            action: "",
                                                            isActive: true,
                                                            // title: "",
                                                            // message: "",
                                                            roles: [],
                                                        },
                                                    ],
                                                }))
                                            }
                                        >
                                            + Add Action Template
                                        </button>
                                    </div>

                                    {/* Submit */}
                                    <button
                                        className="mt-4 px-3 py-2 max-w-sm"
                                        onClick={save}
                                    >
                                        {loading ? (
                                            <BtnLoader />
                                        ) : id ? (
                                            "Update Channel"
                                        ) : (
                                            "Add Channel"
                                        )}
                                    </button>
                                </div>
                            )}

                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
