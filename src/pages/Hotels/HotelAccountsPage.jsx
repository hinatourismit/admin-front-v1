import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import {
    BtnLoader,
    MultipleSelectDropdown,
    SelectDropdown,
} from "../../components";
import axios from "../../axios";

export default function HotelAccountsPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [creditCodes, setCreditCodes] = useState([]);
    const [debitCodes, setDebitCodes] = useState([]);
    const [accounts, setAccounts] = useState({
        creditCodeId: "",
        debitCodeId: "",
    });
    const { id } = useParams();
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);
    const { setSelectedSection } = useOutletContext();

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
                `/hotels/gl-code/update/${id}`,
                {
                    debitCodeId: accounts.debitCodeId,
                    creditCodeId: accounts.creditCodeId,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate(`/hotels`);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchGlCode = async () => {
        try {
            const response = await axios.get(`/account/gl-code/list/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setDebitCodes(response.data.debitCodes);
            setCreditCodes(response.data.creditCodes);
            setInventoryCodes(response.data.inventoryCodes);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchAccounts = async () => {
        try {
            const response = await axios.get(`/hotels/gl-code/single/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const { debitCodeId, creditCodeId, inventoryCodeId } =
                response.data;

            setAccounts((prev) => ({
                ...prev,
                debitCodeId,
                creditCodeId,
            }));
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAccounts();
        fetchGlCode();
    }, []);

    useEffect(() => {
        setSelectedSection("accounts");
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between border-b border-dashed p-4">
                <h1 className="font-medium">Update Accounts</h1>
            </div>

            <form action="" className="p-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-3 items-end gap-5">
                    <div>
                        <label htmlFor="">Select Expense Gl Code *</label>
                        <SelectDropdown
                            data={debitCodes}
                            valueName={"_id"}
                            displayName={"name"}
                            placeholder={"Select debit"}
                            selectedData={accounts?.debitCodeId}
                            setSelectedData={(val) => {
                                setAccounts((prev) => {
                                    return {
                                        ...prev,
                                        ["debitCodeId"]: val,
                                    };
                                });
                            }}
                        />
                    </div>{" "}
                    <div>
                        <label htmlFor="">Select Revenue Gl Code*</label>
                        <SelectDropdown
                            data={creditCodes}
                            valueName={"_id"}
                            displayName={"name"}
                            placeholder={"Select credit"}
                            selectedData={accounts?.creditCodeId}
                            setSelectedData={(val) => {
                                setAccounts((prev) => {
                                    return {
                                        ...prev,
                                        ["creditCodeId"]: val,
                                    };
                                });
                            }}
                        />
                    </div>
                    {/* <div>
                                    <label htmlFor="">Shared Sku *</label>
                                    <input
                                        type="text"
                                        // placeholder="Ex: Pearl Heli Tour (12 Mins. Ride)"
                                        name="name"
                                        value={accounts?.sharedSkuNo || ""}
                                        // onChange={handleChange}
                                        disabled
                                    />
                                </div> */}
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
                        Back
                    </button>
                    <button className="w-[150px]">
                        {isLoading ? <BtnLoader /> : "Update Accounts"}
                    </button>
                </div>
            </form>
        </div>
    );
}
