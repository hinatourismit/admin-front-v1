import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SelectDropdown } from "../../components";
import { BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";

function AddAccountCashBookPage() {
    const [data, setData] = useState({
        date: "",
        debitChartAccoutId: "",
        creditChartAccoutId: "",
        totalAmount: 0,
        netAmount: 0,
        vatAmount: 0,
        govtChargeAmount: 0,
        comments: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [chartOfAccounts, setChartOfAccounts] = useState([]);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setData({
            ...data,
            [name]: value,
        });
    };
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchChartOfAccounts = async () => {
        try {
            const res = await axios.get(`/account/chart/all`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setChartOfAccounts(res?.data?.chartAccounts);
        } catch (error) {
            console.log(error);
        }
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            const res = await axios.post(`/account/cash-book/add`, data, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setIsLoading(false);
            navigate("/accounts/cash-book");
        } catch (error) {
            console.log(error);
            setIsLoading(false);
            setError(error.response.data.error || "somthing went wrong");
        }
    };

    useEffect(() => {
        fetchChartOfAccounts();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Add Cash Book Entries
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/accounts/gl-code" className="text-textColor">
                        Cash Book Entry{" "}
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
                                <label htmlFor="">Debit Accounts *</label>
                                <SelectDropdown
                                    data={chartOfAccounts}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Accounts"}
                                    selectedData={data.debitChartAccoutId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["debitChartAccoutId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">Credit Accounts *</label>
                                <SelectDropdown
                                    data={chartOfAccounts}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Accounts"}
                                    selectedData={data.creditChartAccoutId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["creditChartAccoutId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Date </label>
                                <input
                                    className=""
                                    type="date"
                                    name="date"
                                    value={data?.date || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="">NET Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter VAT Amount"
                                    name="netAmount"
                                    value={data.netAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">VAT Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter VAT Amount"
                                    name="vatAmount"
                                    value={data.vatAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">Govt Charge Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter Govt Charge Amount"
                                    name="govtChargeAmount"
                                    value={data.govtChargeAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">Total Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter Total Amount"
                                    name="totalAmount"
                                    value={data.totalAmount || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                        </div>{" "}
                        <div>
                            <label htmlFor="">Comments</label>
                            <textarea
                                type="text"
                                placeholder="Enter Total Amount"
                                name="comments"
                                value={data.comments || ""}
                                onChange={handleChange}
                                required
                            />
                        </div>{" "}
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

export default AddAccountCashBookPage;
