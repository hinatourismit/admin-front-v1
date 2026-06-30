import React, { useEffect, useState } from "react";
import {
    Link,
    useNavigate,
    useParams,
    useSearchParams,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { BtnLoader, MultipleSelectDropdown } from "../../components";
import axios from "../../axios";
import DisplayTag from "../../components/DisplayTag";

export default function EditSalesRespersentativePage() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [admins, setAdmins] = useState([]);
    const [resellers, setResellers] = useState([]);
    const [data, setData] = useState({
        a2as: [],
        hotels: [],
        fligths: [],
        quotations: [],
        attractions: [],
        visas: [],
        resellers: [],
    });
    const [isPageLoading, setIsPageLoading] = useState(true);

    const navigate = useNavigate();
    const { id } = useParams();

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchAdmins = async () => {
        try {
            const response = await axios.get(`/access/admins`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            console.log(response, "response");
            setAdmins(response.data.admins);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get(`access/resellers/list?id=${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setResellers(response.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchAdmins();
    }, []);

    const handleAccessChange = (selectedData, module) => {
        setData((prev) => {
            return { ...prev, [module]: selectedData };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.patch(`/access/group/update/${id}`, data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setIsLoading(false);
            navigate(`/sales-representative`);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchData = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(`/access/group/single/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const {
                name,
                resellers,
                a2as,
                hotels,
                attractions,
                fligths,
                quotations,
                visas,
            } = response.data;
            setData((prev) => {
                return {
                    ...prev,
                    name: name || "",
                    resellers: resellers || [],
                    a2as: a2as || [],
                    hotels: hotels || [],
                    attractions: attractions || [],
                    fligths: fligths || [],
                    quotations: quotations || [],
                    visas: visas || [],
                };
            });
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const removeElement = (key, index) => {
        try {
            setData((prev) => {
                return {
                    ...prev,
                    [key]: prev[key].filter((_, ind) => ind !== index),
                };
            });
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Edit Sales Representative
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/b2b/sales-represntative"
                        className="text-textColor"
                    >
                        sales-represntative{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>edit</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    {" "}
                    <form action="" onSubmit={handleSubmit}>
                        {" "}
                        <div>
                            <h2 className="font-[600] text-lg mb-3">
                                Sales Representatives{" "}
                            </h2>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="pb-5">
                                    <label htmlFor="">Name *</label>
                                    <input
                                        type="text"
                                        placeholder="Enter  Name"
                                        name="name"
                                        value={data.name || ""}
                                        onChange={(e) => {
                                            handleAccessChange(
                                                e.target.value,
                                                "name"
                                            );
                                        }}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="">Attraction</label>

                                    <MultipleSelectDropdown
                                        data={admins}
                                        displayName={"name"}
                                        valueName={"_id"}
                                        selectedData={data?.attractions}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "attractions"
                                            );
                                        }}
                                        randomIndex={"attractions"}
                                    />
                                    <DisplayTag
                                        data={data.attractions}
                                        arrayItems={admins}
                                        removeFunction={removeElement}
                                        product={"attractions"}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">A2a</label>

                                    <MultipleSelectDropdown
                                        data={admins}
                                        displayName={"name"}
                                        valueName={"_id"}
                                        selectedData={data?.a2as}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "a2as"
                                            );
                                        }}
                                        randomIndex={"a2as"}
                                    />
                                    <DisplayTag
                                        data={data.a2as}
                                        arrayItems={admins}
                                        removeFunction={removeElement}
                                        product={"a2as"}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">Hotel</label>
                                    <MultipleSelectDropdown
                                        data={admins}
                                        displayName={"name"}
                                        valueName={"_id"}
                                        selectedData={data?.hotels}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "hotels"
                                            );
                                        }}
                                        randomIndex={"hotels"}
                                    />{" "}
                                    <DisplayTag
                                        data={data.hotels}
                                        arrayItems={admins}
                                        removeFunction={removeElement}
                                        product={"hotels"}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">Flight</label>

                                    <MultipleSelectDropdown
                                        data={admins}
                                        displayName={"name"}
                                        valueName={"_id"}
                                        selectedData={data?.fligths}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "fligths"
                                            );
                                        }}
                                        randomIndex={"fligths"}
                                    />
                                    <DisplayTag
                                        data={data?.fligths}
                                        arrayItems={admins}
                                        removeFunction={removeElement}
                                        product={"fligths"}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">Quotation</label>

                                    <MultipleSelectDropdown
                                        data={admins}
                                        displayName={"name"}
                                        valueName={"_id"}
                                        selectedData={data?.quotations}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "quotations"
                                            );
                                        }}
                                        randomIndex={"quotations"}
                                    />
                                    <DisplayTag
                                        data={data?.quotations}
                                        arrayItems={admins}
                                        removeFunction={removeElement}
                                        product={"quotations"}
                                    />
                                </div>{" "}
                                <div>
                                    <label htmlFor="">Visa</label>

                                    <MultipleSelectDropdown
                                        data={admins}
                                        displayName={"name"}
                                        valueName={"_id"}
                                        selectedData={data?.visas}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "visas"
                                            );
                                        }}
                                        randomIndex={"visas"}
                                    />
                                    <DisplayTag
                                        data={data?.visas}
                                        arrayItems={admins}
                                        removeFunction={removeElement}
                                        product={"visas"}
                                    />
                                </div>{" "}
                            </div>
                            <h2 className="font-[600] text-lg mb-3 mt-3">
                                B2b{" "}
                            </h2>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="">B2b</label>

                                    <MultipleSelectDropdown
                                        data={resellers}
                                        displayName={"companyName"}
                                        valueName={"_id"}
                                        bracketName={"agentCode"}
                                        selectedData={data?.resellers}
                                        setSelectedData={(selAccess) => {
                                            handleAccessChange(
                                                selAccess,
                                                "resellers"
                                            );
                                        }}
                                        randomIndex={"attractions"}
                                    />
                                    <DisplayTag
                                        data={data?.resellers}
                                        arrayItems={resellers}
                                        removeFunction={removeElement}
                                        product={"resellers"}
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
                                <button className="w-[120px]">
                                    {isLoading ? <BtnLoader /> : "Update"}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
