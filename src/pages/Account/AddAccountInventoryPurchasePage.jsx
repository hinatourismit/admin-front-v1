import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import axios from "../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    SelectDropdown,
} from "../../components";

function AddAccountInventoryPurchasePage() {
    const [data, setData] = useState({
        productType: "attraction",
        productId: "",
        totalCost: 0,
        cost: 0,
        vat: 0,
        govtCharge: 0,
    });

    const [productTypes, setProductTypes] = useState([
        {
            name: "attraction",
        },
        { name: "visa" },
        { name: "a2a" },
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [products, setProducts] = useState([]);
    const [attractions, setAttractions] = useState([]);
    const { jwtToken } = useSelector((state) => state.admin);
    const { countries } = useSelector((state) => state.general);
    const navigate = useNavigate();
    const [vendors, setVendors] = useState([]);
    // const handleChange = (e) => {
    //     setData((prev) => {
    //         return { ...prev, [e.target.name]: e.target.value };
    //     });
    // };

    const fetchAttractions = async () => {
        try {
            const response = await axios.get(`/orders/attraction/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setAttractions(response.data);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
        }
    };

    const fetchVendor = async () => {
        try {
            const response = await axios.get(`/vendor/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setVendors(response.data.vendors);
        } catch (err) {}
    };

    const fetchActivities = async () => {
        try {
            const response = await axios.get(
                `/orders/attraction/activities/list/${data.attractionId}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setProducts(response.data);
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

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.post(
                "/account/inventory/add",
                {
                    productType: data.productType,
                    productId: data.productId,
                    totalCost: Number(data.totalCost),
                    cost: Number(data.cost),
                    vat: Number(data.vat),
                    govtCharge: Number(data.govtCharge),
                    vendorId: data.vendorId,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            navigate("/accounts/inventory/purchase");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (data.attractionId) {
            fetchActivities();
        }
    }, [data.attractionId]);

    useEffect(() => {
        fetchVendor();
        fetchAttractions();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">ADD PURCHASE ENTRY</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/inventory/purchase" className="text-textColor">
                        Purchase Entry{" "}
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
                                <label htmlFor="">Product Type </label>

                                <SelectDropdown
                                    data={productTypes}
                                    valueName={"name"}
                                    displayName={"name"}
                                    placeholder={"Select Product Type"}
                                    selectedData={data.productType}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ["productType"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            {data.productType === "attraction" && (
                                <div>
                                    <label htmlFor="">Attraction </label>
                                    <SelectDropdown
                                        data={attractions}
                                        valueName={"_id"}
                                        displayName={"title"}
                                        placeholder={"Select attraction"}
                                        selectedData={data.attractionId}
                                        setSelectedData={(val) => {
                                            setData((prev) => {
                                                return {
                                                    ...prev,
                                                    ["attractionId"]: val,
                                                };
                                            });
                                        }}
                                    />
                                </div>
                            )}
                            <div>
                                <label htmlFor="">Product </label>
                                <SelectDropdown
                                    data={products}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select Product"}
                                    selectedData={data.productId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["productId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">Vendors </label>
                                <SelectDropdown
                                    data={vendors}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select vendor"}
                                    selectedData={data.vendorId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["vendorId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="">Total Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter account Nature name"
                                    name="totalCost"
                                    value={data.totalCost || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="">Net Amount </label>
                                <input
                                    type="number"
                                    placeholder="Enter account Nature name"
                                    name="cost"
                                    value={data.cost || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">VAT Amount</label>
                                <input
                                    type="number"
                                    placeholder="Enter account Nature name"
                                    name="vat"
                                    value={data.vat || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>{" "}
                            <div>
                                <label htmlFor="">GOVT Charges </label>
                                <input
                                    type="number"
                                    placeholder="Enter account Nature name"
                                    name="govtCharge"
                                    value={data.govtCharge || ""}
                                    onChange={handleChange}
                                    required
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

export default AddAccountInventoryPurchasePage;
