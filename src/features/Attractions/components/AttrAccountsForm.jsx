import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../../axios";
import { BtnLoader, SelectDropdown } from "../../../components";

function AttrAccountsForm({ section }) {
    const [creditCodes, setCreditCodes] = useState([]);
    const [debitCodes, setDebitCodes] = useState([]);
    const [inventoryCodes, setInventoryCodes] = useState([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [accounts, setAccounts] = useState({
        creditCodeId: "",
        debitCodeId: "",
        inventoryCodeId: "",
    });
    const { id } = useParams();
    const navigate = useNavigate();

    const { jwtToken } = useSelector((state) => state.admin);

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
            const response = await axios.get(`/attractions/gl-code/${id}`, {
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

    const submitAccount = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.put(
                `/attractions/gl-code/${id}`,
                {
                    debitCodeId: accounts.debitCodeId,
                    creditCodeId: accounts.creditCodeId,
                    inventoryCodeId: accounts.inventoryCodeId,
                },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate(-1);
        } catch (err) {
            console.log(err);
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchGlCode();
        fetchAccounts();
    }, []);

    return (
        <div className={section === 6 ? "block" : "hidden"}>
            {" "}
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
                <div>
                    <label htmlFor="">Select Inventory Gl Code*</label>
                    <SelectDropdown
                        data={inventoryCodes}
                        valueName={"_id"}
                        displayName={"name"}
                        placeholder={"Select Inventory"}
                        selectedData={accounts?.inventoryCodeId}
                        setSelectedData={(val) => {
                            setAccounts((prev) => {
                                return {
                                    ...prev,
                                    ["inventoryCodeId"]: val,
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
                    <button className="w-[150px]" onClick={submitAccount}>
                        Update Accounts
                    </button>
                )}
            </div>
        </div>
    );
}

export default AttrAccountsForm;
