import React, { useEffect, useState } from "react";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
    BtnLoader,
    SelectDropdown,
    PageLoader,
    MultipleSelectDropdown,
} from "../../components";
import { MdClose } from "react-icons/md";
import DisplayTag from "../../components/DisplayTag";
import { toast } from "../../utils/toast";

export default function SingleVendorAccountsPage() {
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [data, setData] = useState({
        availableProviders: [],
        categories: [],
    });
    const [providers, setProviders] = useState([]);
    const [categories, setCategories] = useState([]);

    const [selectedProvider, setSelectedProvider] = useState("");
    const [providerCode, setProviderCode] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isBtnLoading, setIsBtnLoading] = useState(false);

    const [isClearLoading, setIsClearLoading] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);
    const { id } = useParams();

    // const fetchResellerAccountsSettings = async () => {
    //     try {
    //         setIsPageLoading(true);
    //         const response = await axios.get(
    //             `/accounts/resellers/settings/single/${id}`,
    //             {
    //                 headers: { authorization: `Bearer ${jwtToken}` },
    //             }
    //         );
    //         setData({
    //             availableProviders: response?.data?.availableProviders || [],
    //         });
    //         setIsPageLoading(false);
    //     } catch (err) {
    //         console.log(err);
    //     }
    // };

    const fetchProviders = async () => {
        try {
            const response = await axios.get(
                `/visa/external/account-providers`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setIsPageLoading(false);
            setProviders(response.data?.providers || []);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchProviderDetails = async () => {
        try {
            const response = await axios.get(
                `/vendor/${id}/accounts/creditor`,

                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setSelectedProvider(
                response.data?.creditor?.extAccountProvider?._id
            );
            setProviderCode(response.data?.creditor?.code);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchVendorCategories = async () => {
        try {
            const response = await axios.get(
                `/account/chart/categories/single-user/${id}`,
                {
                    params: { type: "vendor" },
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setData((prev) => ({
                ...prev,
                categories: (response.data.categories || []).map((c) => c._id),
            }));
        } catch (err) {
            console.log(err);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                "/account/chart/categories/all?skip=0&limit=0",
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setCategories(response?.data?.accountCategories);
        } catch (err) {
            console.log(err);
        }
    };

    const handleUpdateCategories = async () => {
        setIsLoading(true);
        try {
            await axios.put(
                `/account/chart/categories/update-single-user/`,
                {
                    id,
                    categories: data.categories,
                },
                {
                    params: { type: "vendor" },
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setIsLoading(false);
            toast.success("Categories Updated Successfully");
        } catch (err) {
            setIsLoading(false);
            setError(
                err?.response?.data?.error || "Failed to update categories"
            );
        }
    };

    // const updateResellerAccountsSettings = async () => {
    //     try {
    //         setIsLoading(true);
    //         setError("");
    //         const availableProviders = data.availableProviders?.map((item) => ({
    //             providerId: item.providerId,
    //             code: item.code,
    //         }));
    //         await axios.patch(
    //             "/accounts/resellers/settings/upsert",
    //             {
    //                 resellerId: id,
    //                 availableProviders,
    //             },
    //             {
    //                 headers: { authorization: `Bearer ${jwtToken}` },
    //             }
    //         );
    //         setIsLoading(false);
    //     } catch (err) {
    //         setError(
    //             err?.response?.data?.error || "something went wrong, try again"
    //         );
    //         setIsLoading(false);
    //     }
    // };

    // const clearResellerAccountsSettings = async () => {
    //     try {
    //         setIsClearLoading(true);
    //         await axios.patch(
    //             `/accounts/resellers/settings/clear/${id}`,
    //             {},
    //             {
    //                 headers: { authorization: `Bearer ${jwtToken}` },
    //             }
    //         );
    //         setData({ availableProviders: [] });
    //         setIsClearLoading(false);
    //     } catch (err) {
    //         console.log(err);
    //         setIsClearLoading(false);
    //     }
    // };

    useEffect(() => {
        // fetchResellerAccountsSettings();
        fetchProviders();
        fetchProviderDetails();
        fetchCategories();
        fetchVendorCategories();
    }, []);

    const handleAddProvider = async () => {
        setIsBtnLoading(true);
        // if (selectedProvider && providerCode) {
        //     const providerObj = providers.find(
        //         (p) => p._id === selectedProvider
        //     );
        //     if (
        //         !data.availableProviders.some(
        //             (ap) => ap.providerId === selectedProvider
        //         )
        //     ) {
        //         // Optimistically update UI
        //         setData((prev) => ({
        //             ...prev,
        //             availableProviders: [
        //                 ...prev.availableProviders,
        //                 {
        //                     providerId: selectedProvider,
        //                     providerName:
        //                         providerObj?.providerName || providerObj?.name,
        //                     code: providerCode,
        //                 },
        //             ],
        //         }));
        try {
            await axios.post(
                "/vendor/accounts/creditor/add",
                {
                    vendorId: id,
                    code: providerCode,
                    extAccountProvider: selectedProvider,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setIsBtnLoading(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, try again"
            );
        }
        // setSelectedProvider(selectedProvider);
        // setProviderCode(providerCode);
    };

    const removeElement = (key, index) => {
        try {
            setData((prev) => ({
                ...prev,
                [key]: prev[key].filter((itemId) => itemId !== id),
            }));
        } catch (err) {
            console.log(err);
        }
    };

    const handleAccessChange = (selectedData, module) => {
        setData((prev) => {
            return { ...prev, [module]: selectedData };
        });
    };

    if (isPageLoading) return <PageLoader />;

    return (
        <div className="p-6">
            <div>
                <h2 className="font-medium mb-2">External Acc Providers</h2>
                <div className="grid grid-cols-4 items-end gap-4">
                    <div>
                        <label htmlFor="">Provider</label>
                        <SelectDropdown
                            data={providers}
                            displayName={"name"}
                            placeholder={"Select Provider"}
                            selectedData={selectedProvider}
                            setSelectedData={setSelectedProvider}
                            valueName={"_id"}
                        />
                    </div>
                    <div>
                        <label htmlFor="">Code</label>
                        <input
                            type="text"
                            className="border px-2 py-2 rounded w-full"
                            value={providerCode}
                            onChange={(e) => setProviderCode(e.target.value)}
                        />
                    </div>
                    <div>
                        <button className="px-3" onClick={handleAddProvider}>
                            {isBtnLoading ? <BtnLoader /> : "Add"}
                        </button>
                    </div>
                </div>
                {/* <div className="flex items-center flex-wrap gap-3 mt-4">
                    {data?.availableProviders?.map((item, index) => (
                        <div
                            key={index}
                            className="bg-gray-400 p-2 rounded relative"
                        >
                            <span className="text-sm">
                                {item?.providerName}
                            </span>
                            <span className="block text-[12px] text-[#444]">
                                Code: {item?.code}
                            </span>
                            <span
                                className="absolute top-[-10px] right-[-10px] h-[20px] w-[20px] flex items-center justify-center cursor-pointer text-white bg-red-500 rounded-full"
                                onClick={() => {
                                    let tempAvailableProviders =
                                        data.availableProviders.filter(
                                            (p) =>
                                                p.providerId !== item.providerId
                                        );
                                    setData((prev) => ({
                                        ...prev,
                                        availableProviders:
                                            tempAvailableProviders,
                                    }));
                                }}
                            >
                                <MdClose />
                            </span>
                        </div>
                    ))}
                </div> */}
                <div className="flex items-center justify-end gap-3">
                    {/* <button
                        className="bg-slate-300 text-textColor px-3"
                        onClick={clearResellerAccountsSettings}
                    >
                        {isClearLoading ? "Clearing" : "Clear"}
                    </button>
                    <button
                        className="px-3"
                        onClick={updateResellerAccountsSettings}
                        disabled={isLoading}
                    >
                        {isLoading ? <BtnLoader /> : "Update"}
                    </button> */}
                </div>
                <div>
                    <h2 className="font-medium mb-2">Categories</h2>
                    {data.categories?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {data.categories.map((cat, index) => (
                                <span
                                    key={cat._id || index}
                                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm"
                                >
                                    {cat.categoryName}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="grid grid-cols-4 items-start gap-4">
                        <div>
                            <MultipleSelectDropdown
                                data={categories}
                                displayName={"categoryName"}
                                valueName={"_id"}
                                selectedData={data?.categories}
                                setSelectedData={(selAccess) => {
                                    handleAccessChange(selAccess, "categories");
                                }}
                                randomIndex={"categories"}
                            />
                            <DisplayTag
                                data={data.categories}
                                arrayItems={categories}
                                removeFunction={removeElement}
                                product={"categories"}
                                displayName={"categoryName"}
                            />
                        </div>
                        <button
                            className="px-3"
                            onClick={handleUpdateCategories}
                            disabled={isLoading}
                        >
                            {isLoading ? <BtnLoader /> : "Update Categories"}
                        </button>
                    </div>
                    {error && (
                        <span className="block text-sm text-red-500 mt-2">
                            {error}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
