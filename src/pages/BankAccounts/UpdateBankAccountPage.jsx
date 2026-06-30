import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import { BtnLoader, PageLoader, SelectDropdown } from "../../components";
import axios from "../../axios";

export default function UpdateBankAccountPage() {
    const [data, setData] = useState({
        countryCode: "",
        bankName: "",
        branchAddress: "",
        accountNumber: "",
        ifscCode: "",
        ibanCode: "",
        swiftCode: "",
        accountHolderName: "",
        shortCode: "",
    });
    const [codes, setCodes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isPageLoading, setIsPageLoading] = useState(true);

    const navigate = useNavigate();
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const { countries } = useSelector((state) => state.general);
    const [section, setSection] = useState("bank");

    const [accounts, setAccounts] = useState({
        creditCodeId: "",
        debitCodeId: "",
        accountType: "credit",
    });

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleSectionChange = (e, value) => {
        e.preventDefault();
        setSection(value);
    };

    const fetchGlCode = async () => {
        try {
            const response = await axios.get(`/account/gl-code/list/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setCodes([
                ...response.data.debitCodes,
                ...response.data.creditCodes,
            ]);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchAccounts = async () => {
        try {
            const response = await axios.get(
                `/company/bank-info/gl-code/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const { debitCodeId, creditCodeId } = response.data;

            setAccounts((prev) => ({
                ...prev,

                codeId: debitCodeId ? debitCodeId : creditCodeId,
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
                `/company/bank-info/gl-code/${id}`,
                {
                    codeId: accounts.codeId,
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

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setError("");
            setIsLoading(true);

            await axios.patch(`/company/bank-info/update/${id}`, data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setIsLoading(false);
            navigate("/bank-accounts");
        } catch (err) {
            setError(
                err?.response?.data?.error || "something went wrong, try again"
            );
            setIsLoading(false);
        }
    };

    const fetchSingleBankAccount = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/company/bank-info/single/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setData((prev) => {
                return {
                    ...prev,
                    countryCode: response?.data?.countryCode,
                    bankName: response?.data?.bankName,
                    branchAddress: response?.data?.branchAddress,
                    ifscCode: response?.data?.ifscCode,
                    ibanCode: response?.data?.ibanCode,
                    swiftCode: response?.data?.swiftCode,
                    accountNumber: response?.data?.accountNumber,
                    accountHolderName: response?.data?.accountHolderName,
                    shortCode: response?.data?.shortCode,
                };
            });
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchSingleBankAccount();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">Update Bank Account</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/bank-accounts" className="text-textColor">
                        Bank Accounts{" "}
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
                    <div className="bg-white rounded  shadow-sm">
                        <div className="flex items-center gap-[13px] px-4 border-b border-b-dahsed">
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "bank"
                                        ? "border-b border-b-orange-500"
                                        : "")
                                }
                                onClick={(e) => {
                                    handleSectionChange(e, "bank");
                                }}
                            >
                                Bank
                            </button>
                            <button
                                className={
                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                    (section === "accounts"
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
                    </div>{" "}
                    <div className={` ${section === "bank" ? "" : "hidden"}`}>
                        <div className="bg-white rounded p-6 shadow-sm">
                            <form action="" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-4 gap-3">
                                    <div>
                                        <label htmlFor="">Country</label>
                                        <SelectDropdown
                                            data={countries}
                                            displayName={"countryName"}
                                            valueName={"isocode"}
                                            placeholder={"Select Country"}
                                            selectedData={data.countryCode}
                                            setSelectedData={(val) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        countryCode: val,
                                                    };
                                                });
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Bank Name</label>
                                        <input
                                            type="text"
                                            placeholder="Ex: Abc Bank"
                                            name="bankName"
                                            value={data.bankName || ""}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Bank Address</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Bank Address"
                                            name="branchAddress"
                                            value={data.branchAddress || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Account Number</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Account Number"
                                            name="accountNumber"
                                            value={data.accountNumber || ""}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">IFSC Code</label>
                                        <input
                                            type="text"
                                            placeholder="Enter IFSC Code"
                                            name="ifscCode"
                                            value={data.ifscCode || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">IBAN Code</label>
                                        <input
                                            type="text"
                                            placeholder="Enter IBAN Code"
                                            name="ibanCode"
                                            value={data.ibanCode || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Swift Code</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Swift Code"
                                            name="swiftCode"
                                            value={data.swiftCode || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Holder Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Account Holder Name"
                                            name="accountHolderName"
                                            value={data.accountHolderName || ""}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>{" "}
                                    <div>
                                        <label htmlFor="">Short Code</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Short Code"
                                            name="shortCode"
                                            value={data.shortCode || ""}
                                            onChange={handleChange}
                                            required
                                            // disabled={true}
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
                                    <button className="w-[170px]">
                                        {isLoading ? (
                                            <BtnLoader />
                                        ) : (
                                            "Update Bank Account"
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>{" "}
                    <div
                        className={` ${section === "accounts" ? "" : "hidden"}`}
                    >
                        <div className="bg-white rounded p-6 shadow-sm">
                            {" "}
                            <form action="" onSubmit={handleSubmit}>
                                {" "}
                                <div className="grid grid-cols-4 items-end gap-3">
                                    <div>
                                        <label htmlFor="">
                                            Select Gl Code *
                                        </label>
                                        <SelectDropdown
                                            data={codes}
                                            valueName={"_id"}
                                            displayName={"name"}
                                            placeholder={"Select Gl Code"}
                                            selectedData={accounts?.codeId}
                                            setSelectedData={(val) => {
                                                setAccounts((prev) => {
                                                    return {
                                                        ...prev,
                                                        ["codeId"]: val,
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
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
