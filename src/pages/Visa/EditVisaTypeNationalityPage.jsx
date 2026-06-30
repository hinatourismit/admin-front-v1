import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { RichTextEditor, SelectDropdown } from "../../components";
import {
    VisaCountrySingleRow,
    VisaTypeListSingleRow,
} from "../../features/Visa";

import axios from "../../axios";

export default function EditVisaTypeNationalityPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [visas, setVisas] = useState([]);
    const [selectedVisaType, setSelectedVisaType] = useState([]);
    const navigate = useNavigate();
    const { id, section, visaId } = useParams();
    const [tabSection, setTabSection] = useState("visaType");
    const [creditCodes, setCreditCodes] = useState([]);
    const [debitCodes, setDebitCodes] = useState([]);
    const [accounts, setAccounts] = useState({
        creditCodeId: "",
        debitCodeId: "",
    });

    const [data, setData] = useState({
        visaId: visaId || "",
        visaName: "",
        adultCost: "",
        adultPrice: "",
        childCost: "",
        childPrice: "",
        createdFor: "",
    });

    const fetchVisaTypes = async () => {
        try {
            setError("");

            const response = await axios.get(
                `/visa/nationality/visa-type/list`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setVisas(response.data.visas);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
        }
    };

    const fetchVisaType = async () => {
        try {
            setError("");

            const response = await axios.get(
                `/visa/nationality/${id}/visa-type/${visaId}/${section}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            const { adultCost, adultPrice, childCost, childPrice, createdFor } =
                response.data;

            setData((prev) => ({
                ...prev,
                adultCost: adultCost,
                adultPrice: adultPrice,
                childCost: childCost,
                childPrice: childPrice,
                createdFor: createdFor,
            }));
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
        }
    };

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async (e, terminalId) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const {
                adultPrice,
                childPrice,
                adultCost,
                childCost,
                visaId,
                createdFor,
            } = data;

            const response = await axios.patch(
                `/visa/nationality/update`,
                {
                    adultPrice,
                    childPrice,
                    adultCost,
                    childCost,
                    visaType: visaId,
                    nationality: id,
                    createdFor,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate(`/visa/nationalities/${id}/edit`);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchVisaTypes();
        fetchVisaType();
    }, []);

    const handleSectionChange = (e, value) => {
        e.preventDefault();
        setTabSection(value);
    };
    const fetchActivityGlCode = async () => {
        try {
            const response = await axios.get(
                `/attractions/gl-code/${activityId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            const { debitCodeId, creditCodeId } = response.data;

            setAccounts({ debitCodeId, creditCodeId });
        } catch (err) {}
    };

    useEffect(() => {
        fetchActivityGlCode();
    }, []);

    const submitAccount = async () => {
        try {
            setIsLoading(true);

            const response = await axios.put(
                `/attractions/gl-code/${activityId}`,
                { ...accounts },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);

            console.log(err);
        }
    };

    const fetchGlCode = async () => {
        try {
            const response = await axios.get(`/account/gl-code/list/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setDebitCodes(response.data.debitCodes);
            setCreditCodes(response.data.creditCodes);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchGlCode();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Edit {section} Visa Type
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/visa" className="text-textColor">
                        Nationality{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/visa" className="text-textColor">
                        VisaType{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Edit</span>
                </div>
            </div>
            <div className="p-6">
                <form onSubmit={handleSubmit}>
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">
                                Edit {section} Visa Type
                            </h1>
                        </div>

                        <div className="p-6">
                            {" "}
                            <div className="bg-white rounded  shadow-sm">
                                <div className="flex items-center gap-[13px] px-4 border-b border-b-dahsed">
                                    <button
                                        className={
                                            "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                            (tabSection === "visaType"
                                                ? "border-b border-b-orange-500"
                                                : "")
                                        }
                                        onClick={(e) => {
                                            handleSectionChange(e, "visaType");
                                        }}
                                    >
                                        Visa Type
                                    </button>
                                    <button
                                        className={
                                            "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                            (tabSection === "accounts"
                                                ? "border-b border-b-orange-500"
                                                : "")
                                        }
                                        onClick={(e) => {
                                            handleSectionChange(e, "accounts");
                                        }}
                                    >
                                        Accounts
                                    </button>
                                </div>
                                <div
                                    className={` ${
                                        tabSection === "visaType"
                                            ? ""
                                            : "hidden"
                                    }`}
                                >
                                    {" "}
                                    <form
                                        className="p-6"
                                        action=""
                                        onSubmit={handleSubmit}
                                    >
                                        <div className="grid grid-cols-3 gap-[20px]">
                                            <div className="mt-4">
                                                <label htmlFor="">
                                                    Visa Types
                                                </label>
                                                <select
                                                    name="visaId"
                                                    value={data.visaId || ""}
                                                    onChange={handleChange}
                                                >
                                                    <option hidden>
                                                        Select Visa
                                                    </option>
                                                    {visas?.map(
                                                        (visa, index) => {
                                                            return (
                                                                <option
                                                                    value={
                                                                        visa?._id
                                                                    }
                                                                    key={index}
                                                                >
                                                                    {
                                                                        visa?.visaName
                                                                    }{" "}
                                                                    -{" "}
                                                                    {
                                                                        visa
                                                                            ?.visa
                                                                            ?.name
                                                                    }
                                                                </option>
                                                            );
                                                        }
                                                    )}{" "}
                                                </select>
                                            </div>
                                            <div className="mt-4">
                                                <label htmlFor="">
                                                    Adult Price *
                                                </label>
                                                <input
                                                    type="number"
                                                    value={
                                                        data.adultPrice || ""
                                                    }
                                                    name="adultPrice"
                                                    onChange={handleChange}
                                                    placeholder="Enter Adult Price"
                                                    required
                                                />
                                            </div>
                                            <div className="mt-4">
                                                <label htmlFor="">
                                                    Child Price{" "}
                                                </label>
                                                <input
                                                    type="number"
                                                    value={
                                                        data.childPrice || ""
                                                    }
                                                    name="childPrice"
                                                    onChange={handleChange}
                                                    placeholder="Enter Child Price"
                                                    required
                                                />
                                            </div>{" "}
                                            <div className="mt-4">
                                                <label htmlFor="">
                                                    Adult Cost
                                                </label>
                                                <input
                                                    type="number"
                                                    value={data.adultCost || ""}
                                                    name="adultCost"
                                                    onChange={handleChange}
                                                    placeholder="Enter Adult Cost"
                                                    required
                                                />
                                            </div>
                                            <div className="mt-4">
                                                <label htmlFor="">
                                                    Child Cost *
                                                </label>
                                                <input
                                                    type="number"
                                                    value={data.childCost || ""}
                                                    name="childCost"
                                                    onChange={handleChange}
                                                    placeholder="Enter Child Cost"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        {error && (
                                            <span className="text-sm text-red-500 block mt-4">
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
                                            <button
                                                className="w-[100px] bg-primaryColor"
                                                type="submit"
                                            >
                                                Edit
                                            </button>
                                        </div>
                                    </form>
                                </div>{" "}
                                <div
                                    className={` ${
                                        tabSection === "accounts"
                                            ? ""
                                            : "hidden"
                                    } p-6`}
                                >
                                    <div className="grid grid-cols-3 items-end gap-5">
                                        <div>
                                            <label htmlFor="">SKU No</label>
                                            <input
                                                type="text"
                                                // placeholder="Ex: Pearl Heli Tour (12 Mins. Ride)"
                                                name="name"
                                                value={data?.skuNo || ""}
                                                // onChange={handleChange}
                                                disabled
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="">
                                                Select Debit *
                                            </label>
                                            <SelectDropdown
                                                data={debitCodes}
                                                valueName={"_id"}
                                                displayName={"name"}
                                                placeholder={"Select debit"}
                                                selectedData={
                                                    accounts?.debitCodeId
                                                }
                                                setSelectedData={(val) => {
                                                    setAccounts((prev) => {
                                                        return {
                                                            ...prev,
                                                            ["debitCodeId"]:
                                                                val,
                                                        };
                                                    });
                                                }}
                                            />
                                        </div>{" "}
                                        <div>
                                            <label htmlFor="">
                                                Select Credit *
                                            </label>
                                            <SelectDropdown
                                                data={creditCodes}
                                                valueName={"_id"}
                                                displayName={"name"}
                                                placeholder={"Select credit"}
                                                selectedData={
                                                    accounts?.creditCodeId
                                                }
                                                setSelectedData={(val) => {
                                                    setAccounts((prev) => {
                                                        return {
                                                            ...prev,
                                                            ["creditCodeId"]:
                                                                val,
                                                        };
                                                    });
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-end gap-[12px]">
                                        <button
                                            className="bg-slate-300 text-textColor px-[15px]"
                                            type="button"
                                            onClick={() => navigate(-1)}
                                        >
                                            Cancel
                                        </button>
                                        {isLoading ? (
                                            <button className="w-[150px]">
                                                <BtnLoader />{" "}
                                            </button>
                                        ) : (
                                            <button
                                                className="w-[150px]"
                                                onClick={submitAccount}
                                            >
                                                Update Accounts
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
