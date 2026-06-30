import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

import axios from "../../axios";
import {
    BtnLoader,
    MultipleSelectDropdown,
    PageLoader,
    SelectDropdown,
} from "../../components";

export default function EditAccountGlCodePage() {
    const [data, setData] = useState({
        name: "",
        natureId: "",
        headId: "",
        shortCode: "",
        type: "",
        groupId: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [heads, setHeads] = useState([]);
    const [natures, setNatures] = useState([]);
    const [groups, setGroups] = useState([]);

    const [providers, setProviders] = useState([]);
    const [selectedProvider, setSelectedProvider] = useState("");
    const [providerCode, setProviderCode] = useState("");
    const [isBtnLoading, setIsBtnLoading] = useState(false);
    const [section, setSection] = useState(1);
    const isInitialRender = useRef(true);

    const [enums, setEnums] = useState([
        { name: "debit" },
        { name: "credit" },
        { name: "inventory" },
    ]);

    const { jwtToken } = useSelector((state) => state.admin);
    const { countries } = useSelector((state) => state.general);
    const navigate = useNavigate();
    const { id } = useParams();

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const fetchProviders = async () => {
        try {
            const response = await axios.get(
                `/visa/external/account-providers`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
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
                `/account/gl-code/${id}/ext-provider`,

                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                },
            );
            setSelectedProvider(
                response.data?.providerCodeDetails?.extAccountProvider?._id,
            );
            setProviderCode(response.data?.providerCodeDetails?.code);
        } catch (err) {
            console.log(err);
        }
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.patch(`/account/gl-code/update/${id}`, data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setIsLoading(false);
            navigate("/accounts/gl-code");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again",
            );
            setIsLoading(false);
        }
    };
    const fetchData = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(`/account/head/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setHeads(response.data);

            const response2 = await axios.get(`/account/nature/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setNatures(response2.data);

            const response3 = await axios.get(`/account/group/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setGroups(response3.data);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchData();
        fetchProviders();
        fetchProviderDetails();
    }, []);

    const fetchAirports = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(`/account/gl-code/single/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const { name, headId, natureId, groupId, shortCode, type } =
                response.data;
            setData((prev) => {
                return {
                    ...prev,
                    name,
                    headId,
                    natureId,
                    groupId,
                    shortCode,
                    type,
                };
            });
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAirports();
    }, []);

    const shortCodeChange = () => {
        try {
            const head = heads.find((head) => head._id === data.headId);
            const nature = natures.find((nat) => nat._id === data.natureId);
            const existingRandom = data?.shortCode?.split("-").at(-1);
            const randomNumber =
                existingRandom ?? Math.floor(Math.random() * 9000) + 1000;
            const group = groups.find((g) => g._id === data.groupId);

            setData((prev) => ({
                ...prev,
                shortCode: `${head?.shortCode}-${nature?.shortCode}-${
                    group?.shortCode
                }-${
                    data.type === "debit"
                        ? "DR"
                        : data.type === "credit"
                          ? "CR"
                          : "IN"
                }-${randomNumber}`,
            }));
        } catch (err) {}
    };

    useEffect(() => {
        if (isInitialRender.current) {
            isInitialRender.current = false;
            return;
        }
        shortCodeChange();
    }, [
        groups,
        natures,
        data?.headId,
        data?.natureId,
        data?.type,
        data?.groupId,
    ]);

    const handleAddProvider = async (e) => {
        e.preventDefault();
        setIsBtnLoading(true);
        setError("");
        try {
            await axios.post(
                "/account/gl-code/ext-provider/add",
                {
                    glCodeId: id,
                    code: providerCode,
                    extAccountProvider: selectedProvider,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );
            setIsBtnLoading(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, try again",
            );
        }
        // setSelectedProvider(selectedProvider);
        // setProviderCode(providerCode);
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">EDIT ACCOUNT GLCODE</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/account/gl-code" className="text-textColor">
                        Account GlCode{" "}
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
                    <div className="bg-white rounded-t shadow-sm mt-6">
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
                    </div>
                    <div className="bg-white rounded-b p-6 shadow-sm">
                        {section === 1 ? (
                            <form action="" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label htmlFor="">
                                            Account GlCode Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter  name"
                                            name="name"
                                            value={data.name || ""}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>{" "}
                                    <div>
                                        <label htmlFor="">Select Head *</label>
                                        <SelectDropdown
                                            data={heads}
                                            valueName={"_id"}
                                            displayName={"name"}
                                            placeholder={"Select Head"}
                                            selectedData={data.headId}
                                            setSelectedData={(val) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        ["headId"]: val,
                                                    };
                                                });
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">
                                            Select Nature *
                                        </label>
                                        <SelectDropdown
                                            data={natures}
                                            valueName={"_id"}
                                            displayName={"name"}
                                            placeholder={"Select Head"}
                                            selectedData={data.natureId}
                                            setSelectedData={(val) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        ["natureId"]: val,
                                                    };
                                                });
                                            }}
                                        />
                                    </div>{" "}
                                    <div>
                                        <label htmlFor="">Select Group *</label>
                                        <SelectDropdown
                                            data={groups}
                                            valueName={"_id"}
                                            displayName={"name"}
                                            placeholder={"Select Group"}
                                            selectedData={data.groupId}
                                            setSelectedData={(val) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        ["groupId"]: val,
                                                    };
                                                });
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Select Type *</label>
                                        <SelectDropdown
                                            data={enums}
                                            valueName={"name"}
                                            displayName={"name"}
                                            placeholder={"Select Enum"}
                                            selectedData={data?.type}
                                            setSelectedData={(val) => {
                                                setData((prev) => {
                                                    return {
                                                        ...prev,
                                                        ["type"]: val,
                                                    };
                                                });
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">
                                            Account Short Code{" "}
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
                                    <button className="w-[130px]">
                                        {isLoading ? <BtnLoader /> : "Update "}
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <form action="" onSubmit={handleAddProvider}>
                                <div className="grid grid-cols-4 items-end gap-4">
                                    <div>
                                        <label htmlFor="">Provider</label>
                                        <SelectDropdown
                                            data={providers}
                                            displayName={"name"}
                                            placeholder={"Select Provider"}
                                            selectedData={selectedProvider}
                                            setSelectedData={
                                                setSelectedProvider
                                            }
                                            valueName={"_id"}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="">Code</label>
                                        <input
                                            type="text"
                                            className="border px-2 py-2 rounded w-full"
                                            value={providerCode}
                                            onChange={(e) =>
                                                setProviderCode(e.target.value)
                                            }
                                        />
                                    </div>
                                    <div>
                                        <button className="px-3">
                                            {isBtnLoading ? (
                                                <BtnLoader />
                                            ) : (
                                                "Add"
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
