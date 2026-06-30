import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { RichTextEditor } from "../../components";
import {
    VisaCountrySingleRow,
    VisaTypeListSingleRow,
} from "../../features/Visa";

import axios from "../../axios";
import { MdDelete } from "react-icons/md";

function VisaAddPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [visaList, setVisaList] = useState([]);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalResellers: 0,
    });
    const [error, setError] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();

    const { jwtToken } = useSelector((state) => state.admin);

    const { states, countries } = useSelector((state) => state.general);
    const [accounts, setAccounts] = useState({
        debitCodeId: "",
        creditCodeId: "",
        inventoryCodeId: "",
    });

    const [section, setSection] = useState(1);

    const [selectedGovChargeState, setSelectedGovChargeState] = useState("");
    const [govCharge, setGovCharge] = useState("");
    const [selectedGuaranteeState, setSelectedGuaranteeState] = useState("");
    const [isApplied, setIsApplied] = useState(false);

    const [data, setData] = useState({
        visaName: "",
        visa: "",
        processingTimeFormat: "",
        processingTime: "",
        stayPeriodFormat: "",
        stayPeriod: "",
        validityTimeFormat: "",
        validity: "",
        entryType: "",
        tax: "",
        insurance: "",
        ageTo: "",
        ageFrom: "",
        visaPrice: "",
        purchaseCost: "",
        country: countries?.find((c) => c?.isocode === "AE")?._id || "",
        accounts: { stateGovCharges: [], stateGuarantees: [] },
    });

    const fetchVisaType = async () => {
        try {
            setIsLoading(true);

            if (id != null) {
                const response = await axios.get(`/visa/${id}/visa-type`, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });
                setData(response.data);
            }

            const response = await axios.get("/visa/all", {
                headers: { authorization: `Bearer ${jwtToken}` },
            });
            setVisaList(response.data.visaList);
            setFilters((prev) => {
                return {
                    ...prev,
                    visaList: response.data?.visaList,
                };
            });

            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchVisaType();
    }, [filters.skip, filters.limit]);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id == null) {
                const response = await axios.post("/visa/add", data, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });
            } else {
                const {
                    _id,
                    isDeleted,
                    createdAt,
                    updatedAt,
                    __v,
                    ...dataToSend
                } = data;

                const response = await axios.patch(
                    `/visa/update/${id}/visa-type`,
                    dataToSend,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
            }

            navigate("/visa");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchAccounts = async () => {
        try {
            const response = await axios.get(`/visa/visa-type/gl-code/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const { debitCodeId, creditCodeId, inventoryCodeId } =
                response.data;

            setAccounts((prev) => ({
                ...prev,
                debitCodeId,
                creditCodeId,
                inventoryCodeId,
            }));
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        if (id != null) {
            fetchAccounts();
        }
    }, [id]);

    const availableStates = states?.filter(
        (item) => item?.country === data.country
    );

    const handleAddGovChargePair = () => {
        if (selectedGovChargeState && govCharge) {
            setData((prev) => ({
                ...prev,
                accounts: {
                    ...prev.accounts,
                    stateGovCharges: [
                        ...(prev.accounts.stateGovCharges || []),
                        {
                            state: selectedGovChargeState,
                            charge: Number(govCharge),
                        },
                    ],
                },
            }));
            setSelectedGovChargeState("");
            setGovCharge("");
        }
    };

    const handleRemoveGovChargePair = (idx) => {
        setData((prev) => ({
            ...prev,
            accounts: {
                ...prev.accounts,
                stateGovCharges:
                    idx === -1
                        ? []
                        : prev.accounts.stateGovCharges.filter(
                              (_, i) => i !== idx
                          ),
            },
        }));
    };

    const handleAddGuaranteePair = () => {
        if (selectedGuaranteeState) {
            setData((prev) => ({
                ...prev,
                accounts: {
                    ...prev.accounts,
                    stateGuarantees: [
                        ...(prev.accounts.stateGuarantees || []),
                        {
                            state: selectedGuaranteeState,
                            isApplied: isApplied,
                        },
                    ],
                },
            }));
            setSelectedGuaranteeState("");
            setIsApplied(false);
        }
    };

    const handleRemoveGuaranteePair = (idx) => {
        setData((prev) => ({
            ...prev,
            accounts: {
                ...prev.accounts,
                stateGuarantees:
                    idx === -1
                        ? []
                        : prev.accounts.stateGuarantees.filter(
                              (_, i) => i !== idx
                          ),
            },
        }));
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">Visa</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/visa" className="text-textColor">
                        Visa{" "}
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
                                {id ? "Edit Visa" : "Add Visa"}{" "}
                            </h1>
                        </div>
                        <div className="bg-white rounded shadow-sm">
                            <div className="flex items-center gap-[13px] px-4 border-b border-b-dahsed">
                                <button
                                    onClick={() => setSection(1)}
                                    className={
                                        "px-2 py-4 h-auto bg-transparent text-textColor font-medium rounded-none " +
                                        (section === 1
                                            ? "border-b border-b-orange-500"
                                            : "")
                                    }
                                >
                                    Details
                                </button>
                                <button
                                    onClick={() => setSection(2)}
                                    className={
                                        "px-2 py-4 h-auto bg-transparent text-textColor font-medium rounded-none " +
                                        (section === 2
                                            ? "border-b border-b-orange-500"
                                            : "")
                                    }
                                >
                                    Accounts
                                </button>
                                {/* <Link to="./transactions">
                                                <button
                                                    className={
                                                        "px-2 py-4 h-auto bg-transparent text-textColor font-medium rounded-none " +
                                                        (location.pathname.split("/")[3] ===
                                                        "transactions"
                                                            ? "border-b border-b-orange-500"
                                                            : "")
                                                    }
                                                >
                                                    Transactions
                                                </button>
                                            </Link>
                                            <Link to="./orders">
                                                <button
                                                    className={
                                                        "px-2 py-4 h-auto bg-transparent text-textColor font-medium rounded-none " +
                                                        (location.pathname.split("/")[3] ===
                                                        "attractions-ticket-orders"
                                                            ? "border-b border-b-orange-500"
                                                            : "")
                                                    }
                                                >
                                                    Orders
                                                </button>
                                            </Link> */}
                            </div>

                            {/* <Outlet context={{ reseller, setTotalSubAgents }} /> */}
                        </div>
                        <div className="p-6">
                            {section === 1 ? (
                                <>
                                    {" "}
                                    <div className="grid grid-cols-3 gap-[20px]">
                                        <div>
                                            <label htmlFor="">
                                                {" "}
                                                Visa Title
                                            </label>
                                            <input
                                                type="text"
                                                name="visaName"
                                                value={data.visaName || ""}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="">
                                                Destination
                                            </label>
                                            <select
                                                name="visa"
                                                value={data.visa || ""}
                                                onChange={handleChange}
                                                id=""
                                                className="capitalize"
                                                required
                                            >
                                                <option value="" hidden>
                                                    Select Country
                                                </option>
                                                {visaList?.map(
                                                    (visaList, index) => {
                                                        return (
                                                            <option
                                                                value={
                                                                    visaList?._id
                                                                }
                                                                key={index}
                                                            >
                                                                {
                                                                    visaList
                                                                        ?.country
                                                                        .countryName
                                                                }
                                                            </option>
                                                        );
                                                    }
                                                )}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="">
                                                processingTimeFormat
                                            </label>
                                            <select
                                                name="processingTimeFormat"
                                                id=""
                                                value={
                                                    data.processingTimeFormat ||
                                                    ""
                                                }
                                                onChange={handleChange}
                                            >
                                                <option hidden>
                                                    Select Entry
                                                </option>
                                                <option value="hours">
                                                    Hours
                                                </option>
                                                <option value="days">
                                                    Days
                                                </option>
                                                <option value="months">
                                                    Months
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-[20px] mt-5">
                                        <div>
                                            <label htmlFor="">
                                                processingTime
                                            </label>
                                            <input
                                                type="number"
                                                name="processingTime"
                                                onChange={handleChange}
                                                value={
                                                    data.processingTime || ""
                                                }
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="">
                                                stayPeriodFormat
                                            </label>

                                            <select
                                                name="stayPeriodFormat"
                                                id=""
                                                value={
                                                    data.stayPeriodFormat || ""
                                                }
                                                onChange={handleChange}
                                            >
                                                <option hidden>
                                                    Select Entry
                                                </option>
                                                <option value="hours">
                                                    Hours
                                                </option>
                                                <option value="days">
                                                    Days
                                                </option>
                                                <option value="months">
                                                    Months
                                                </option>
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="">stayPeriod</label>
                                            <input
                                                type="number"
                                                name="stayPeriod"
                                                id=""
                                                onChange={handleChange}
                                                value={data.stayPeriod || ""}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-[20px] mt-5">
                                        <div>
                                            <label htmlFor="">
                                                validityTimeFormat
                                            </label>

                                            <select
                                                name="validityTimeFormat"
                                                id=""
                                                value={
                                                    data.validityTimeFormat ||
                                                    ""
                                                }
                                                onChange={handleChange}
                                            >
                                                <option hidden>
                                                    Select Entry
                                                </option>
                                                <option value="hours">
                                                    Hours
                                                </option>
                                                <option value="days">
                                                    Days
                                                </option>
                                                <option value="months">
                                                    Months
                                                </option>
                                            </select>
                                        </div>
                                        <>
                                            <div>
                                                <label htmlFor="">
                                                    validity
                                                </label>
                                                <input
                                                    name="validity"
                                                    id=""
                                                    type="number"
                                                    onChange={handleChange}
                                                    value={data.validity || ""}
                                                />
                                            </div>

                                            <div>
                                                <label htmlFor="">Entry</label>
                                                <select
                                                    name="entryType"
                                                    id=""
                                                    onChange={handleChange}
                                                    value={data.entryType || ""}
                                                >
                                                    <option hidden>
                                                        Select Entry
                                                    </option>
                                                    <option value="single">
                                                        Single
                                                    </option>
                                                    <option value="multiple">
                                                        Multiple
                                                    </option>
                                                </select>
                                            </div>
                                        </>
                                    </div>
                                    <div className="grid grid-cols-3 gap-[20px] mt-5">
                                        {/* <div>
                                    <label htmlFor="">TAX</label>
                                    <input
                                        type="number"
                                        name="tax"
                                        onChange={handleChange}
                                        value={data.tax || ""}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">insurance</label>
                                    <input
                                        type="number"
                                        name="insurance"
                                        onChange={handleChange}
                                        value={data.insurance || ""}
                                    />
                                </div> */}
                                        {/* <div>
                  <label htmlFor="">Purchase Cost</label>
                  <input
                    type="number"
                    name="purchaseCost"
                    onChange={handleChange}
                    value={data.purchaseCost || ""}
                  />
                </div>
                <div>
                  <label htmlFor="">Visa Price</label>
                  <input
                    type="number"
                    name="visaPrice"
                    onChange={handleChange}
                    value={data.visaPrice || ""}
                  />
                </div> */}

                                        <div>
                                            <label htmlFor="">Age From</label>
                                            <input
                                                type="number"
                                                name="ageFrom"
                                                onChange={handleChange}
                                                value={data.ageFrom || ""}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="">Age To</label>
                                            <input
                                                type="number"
                                                name="ageTo"
                                                onChange={handleChange}
                                                value={data.ageTo || ""}
                                            />
                                        </div>

                                        {/* <div className="flex items-center gap-[10px]">
                <input
                  type="checkbox"
                  className="w-[16px] h-[16px]"
                />
                <label htmlFor="" className="mb-0">
                  is Active
                </label>
              </div> */}
                                        {/* <>
                <div>
                  <label htmlFor="">Stay Period</label>
                  <input
                    name="cancelBeforeTime"
                    id=""
                  />
                </div>
                <div>
                  <label htmlFor="">Processing Time</label>
                  <input
                    type="number"
                    name="cancellationFee"
                  />
                </div>
              </> */}
                                    </div>
                                    {id != null && (
                                        <div className="grid grid-cols-3 gap-[20px] mt-5">
                                            <div>
                                                <label htmlFor="">
                                                    Expense Gl Code *
                                                </label>
                                                <input
                                                    disabled
                                                    type="text"
                                                    value={
                                                        accounts?.debitCodeId
                                                            ?.shortCode
                                                    }
                                                />
                                            </div>{" "}
                                            <div>
                                                <label htmlFor="">
                                                    Revenue Gl Code*
                                                </label>
                                                <input
                                                    type="text"
                                                    disabled
                                                    value={
                                                        accounts?.creditCodeId
                                                            ?.shortCode
                                                    }
                                                />
                                            </div>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <>
                                    <div className="grid grid-cols-3 gap-[20px]">
                                        <div>
                                            <label>Country</label>
                                            <select
                                                value={data.country}
                                                name="country"
                                                onChange={(e) => {
                                                    handleChange(e);
                                                    setSelectedGovChargeState(
                                                        ""
                                                    );
                                                    handleRemoveGovChargePair(
                                                        -1
                                                    );
                                                    handleRemoveGuaranteePair(
                                                        -1
                                                    );
                                                }}
                                            >
                                                <option value="">
                                                    Select Country
                                                </option>
                                                {countries.map((country) => (
                                                    <option
                                                        key={country._id}
                                                        value={country._id}
                                                    >
                                                        {country.countryName}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    {data.country && (
                                        <>
                                            {" "}
                                            <div className="grid grid-cols-3 gap-[20px] mt-5">
                                                <div>
                                                    <label>
                                                        State For Gov Charge
                                                    </label>
                                                    <select
                                                        value={
                                                            selectedGovChargeState
                                                        }
                                                        onChange={(e) =>
                                                            setSelectedGovChargeState(
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Select State
                                                        </option>
                                                        {availableStates.map(
                                                            (state) => (
                                                                <option
                                                                    key={
                                                                        state._id
                                                                    }
                                                                    value={
                                                                        state._id
                                                                    }
                                                                >
                                                                    {
                                                                        state.stateName
                                                                    }
                                                                </option>
                                                            )
                                                        )}
                                                    </select>
                                                </div>
                                                <div>
                                                    <label>Gov Charge</label>
                                                    <input
                                                        type="number"
                                                        value={govCharge}
                                                        onChange={(e) =>
                                                            setGovCharge(
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>
                                                <div className="flex items-end">
                                                    <button
                                                        type="button"
                                                        className="w-[100px] bg-primaryColor"
                                                        onClick={
                                                            handleAddGovChargePair
                                                        }
                                                        disabled={
                                                            !selectedGovChargeState ||
                                                            !govCharge
                                                        }
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-3 gap-[20px] mt-5">
                                                <div>
                                                    <label>
                                                        State For Guarantee
                                                    </label>
                                                    <select
                                                        value={
                                                            selectedGuaranteeState
                                                        }
                                                        onChange={(e) =>
                                                            setSelectedGuaranteeState(
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Select State
                                                        </option>
                                                        {availableStates.map(
                                                            (state) => (
                                                                <option
                                                                    key={
                                                                        state._id
                                                                    }
                                                                    value={
                                                                        state._id
                                                                    }
                                                                >
                                                                    {
                                                                        state.stateName
                                                                    }
                                                                </option>
                                                            )
                                                        )}
                                                    </select>
                                                </div>
                                                <div>
                                                    <label>Is Applied</label>
                                                    <select
                                                        value={
                                                            isApplied
                                                                ? "true"
                                                                : "false"
                                                        }
                                                        onChange={(e) =>
                                                            setIsApplied(
                                                                e.target
                                                                    .value ===
                                                                    "true"
                                                            )
                                                        }
                                                    >
                                                        <option value="true">
                                                            True
                                                        </option>
                                                        <option value="false">
                                                            False
                                                        </option>
                                                    </select>
                                                </div>
                                                <div className="flex items-end">
                                                    <button
                                                        type="button"
                                                        className="w-[100px] bg-primaryColor"
                                                        onClick={
                                                            handleAddGuaranteePair
                                                        }
                                                        disabled={
                                                            !selectedGuaranteeState
                                                        }
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                    {data.accounts.stateGovCharges.length >
                                        0 && (
                                        <div className="mt-4">
                                            <h4 className="font-medium mb-2">
                                                State & Gov Charge
                                            </h4>
                                            <ul>
                                                {data.accounts.stateGovCharges.map(
                                                    (pair, idx) => (
                                                        <li
                                                            key={idx}
                                                            className="flex text-sm items-center gap-3 mb-1"
                                                        >
                                                            <span>
                                                                {
                                                                    states.find(
                                                                        (s) =>
                                                                            s._id ===
                                                                            pair.state
                                                                    )?.stateName
                                                                }{" "}
                                                                - {pair.charge}
                                                            </span>

                                                            <button
                                                                className="h-auto bg-transparent text-red-500 text-xl"
                                                                onClick={() =>
                                                                    handleRemoveGovChargePair(
                                                                        idx
                                                                    )
                                                                }
                                                            >
                                                                <MdDelete />
                                                            </button>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}
                                    {data.accounts.stateGuarantees?.length >
                                        0 && (
                                        <div className="mt-4">
                                            <h4 className="font-medium mb-2">
                                                State & Guarantee Applied
                                            </h4>
                                            <ul>
                                                {data.accounts.stateGuarantees.map(
                                                    (pair, idx) => (
                                                        <li
                                                            key={idx}
                                                            className="flex text-sm items-center gap-3 mb-1"
                                                        >
                                                            <span>
                                                                {
                                                                    states.find(
                                                                        (s) =>
                                                                            s._id ===
                                                                            pair.state
                                                                    )?.stateName
                                                                }{" "}
                                                                -{" "}
                                                                {pair.isApplied
                                                                    ? "Applied"
                                                                    : "Not Applied"}
                                                            </span>

                                                            <button
                                                                className="h-auto bg-transparent text-red-500 text-xl"
                                                                onClick={() =>
                                                                    handleRemoveGuaranteePair(
                                                                        idx
                                                                    )
                                                                }
                                                            >
                                                                <MdDelete />
                                                            </button>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}
                                </>
                            )}
                            <div>
                                {/* <div className="my-5">
                <h1 className="text-[14px]">Descriptions</h1>
                <div className="mt-2">
                    <div className="border border-t-0">
                        <RichTextEditor
                            // getValue={(value) => {
                            //     dispatch(
                            //         setData({ name: "highlights", value })
                            //     );
                            // }}
                            // initialValue={data?.highlights || ""}
                        />
                    </div>
                </div>
            </div> */}
                                {error && (
                                    <span className="text-sm text-red-500 block mt-4">
                                        {error}
                                    </span>
                                )}

                                <div className="mt-4 flex items-center justify-end gap-[12px]">
                                    <button
                                        className="bg-slate-300 text-textColor px-[15px]"
                                        type="button"
                                        onClick={() => {
                                            if (section === 2) {
                                                setSection(1);
                                            } else {
                                                navigate(-1);
                                            }
                                        }}
                                    >
                                        {section === 2 ? "Back" : "Cancel"}
                                    </button>
                                    <button
                                        className="w-[100px] bg-primaryColor"
                                        type="button"
                                        onClick={
                                            section === 2
                                                ? handleSubmit
                                                : () => setSection(2)
                                        }
                                    >
                                        {section === 2 ? "Submit" : "Next"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default VisaAddPage;
