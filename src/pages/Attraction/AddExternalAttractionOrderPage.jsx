import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SelectDropdown, BtnLoader } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { BsFillArrowRightCircleFill } from "react-icons/bs";

export default function AddExternalAttractionOrderPage() {
    const [data, setData] = useState({
        vendor: "", // vendor id
        attractionId: "",
        activityId: "",
        cost: "",
        sellingPrice: "",
        comment: "",
        agent: "", // agent / reseller id
        amountDeductionRequested: false,
    });

    const [file, setFile] = useState(null);
    const [vendors, setVendors] = useState([]);
    const [agents, setAgents] = useState([]);
    const [attractions, setAttractions] = useState([]);
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const { jwtToken } = useSelector((state) => state.admin);

    // Fetch vendors and agents on mount
    useEffect(() => {
        const fetchLookups = async () => {
            try {
                const [vendorsRes, agentsRes, attractionsRes] =
                    await Promise.all([
                        axios.get("/vendor/all/list?limit=0", {
                            headers: { Authorization: `Bearer ${jwtToken}` },
                        }),
                        axios.get("/resellers/all?limit=0", {
                            headers: { Authorization: `Bearer ${jwtToken}` },
                        }),
                        axios.get(`/attractions/all?limit=0`, {
                            headers: { Authorization: `Bearer ${jwtToken}` },
                        }),
                    ]);
                setVendors(vendorsRes?.data?.vendors || []);
                setAgents(agentsRes?.data?.resellers || []);
                setAttractions(attractionsRes?.data?.attractions || []);
            } catch (err) {
                // silently fail - show nothing, user will get validation on submit
                setVendors([]);
                setAgents([]);
                setAttractions([]);
            }
        };
        fetchLookups();
    }, [jwtToken]);

    // fetch activities when attraction selected
    useEffect(() => {
        const fetchActivities = async () => {
            try {
                if (!data.attractionId) {
                    setActivities([]);
                }

                const response = await axios.get(
                    `/attractions/single/${data.attractionId}`,
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
                setActivities(response.data?.activities || []);
            } catch (err) {
                setActivities([]);
            }
        };
        data.attractionId && fetchActivities();
    }, [data.attractionId, jwtToken]);
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === "checkbox") {
            setData((prev) => ({ ...prev, [name]: checked }));
            return;
        }

        if (type === "number") {
            // allow empty value
            setData((prev) => ({
                ...prev,
                [name]: value === "" ? "" : parseFloat(value),
            }));
            return;
        }

        setData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSelect = (field) => (val) => {
        setData((prev) => ({ ...prev, [field]: val }));
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) {
            setFile(null);
            return;
        }

        // limit to PDF only and <= 5MB
        if (file.type !== "application/pdf" || file.size > 5 * 1024 * 1024) {
            setError("Please upload a PDF file under 5MB.");
            setFile(null);
            return;
        }

        setError("");
        setFile(file);
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setError("");

            // Validation
            if (!data.vendor) {
                setError("Vendor is required.");
                return;
            }
            if (!data.attractionId) {
                setError("Attraction is required.");
                return;
            }
            if (!data.activityId) {
                setError("Activity is required.");
                return;
            }
            if (!data.agent) {
                setError("Agent is required.");
                return;
            }
            if (data.cost === "" || isNaN(data.cost)) {
                setError("Cost is required and must be a number.");
                return;
            }
            if (data.sellingPrice === "" || isNaN(data.sellingPrice)) {
                setError("Selling Price is required and must be a number.");
                return;
            }
            if (!file) {
                setError("Please upload the required PDF invoice.");
                return;
            }

            const formData = new FormData();

            formData.append(
                "payload",
                JSON.stringify({
                    vendor: data.vendor,
                    attraction: data.attractionId,
                    activity: data.activityId,
                    agent: data.agent,
                    cost: data.cost,
                    sellingPrice: data.sellingPrice,
                    comment: data.comment,
                    amountDeductionRequested: data.amountDeductionRequested,
                })
            );

            formData.append("file", file);

            setIsLoading(true);
            // Keep endpoint generic. Adjust to backend: change when needed.
            await axios.post("/attractions/orders/external/add", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${jwtToken}`,
                },
            });

            setIsLoading(false);
            // navigate back to list or previous page
            navigate(-1);
        } catch (err) {
            setIsLoading(false);
            setError(
                err?.response?.data?.error ||
                    "Something went wrong while submitting."
            );
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    Add External Attraction Order
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/attractions" className="text-textColor">
                        Attractions
                    </Link>
                    <span>{">"} </span>
                    <span>Add External Order</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] mb-2">
                            <BsFillArrowRightCircleFill /> External Order
                            Details
                        </h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block mb-1">
                                    Attraction *
                                </label>
                                <SelectDropdown
                                    data={attractions}
                                    valueName={"_id"}
                                    displayName={"title"}
                                    placeholder={"Select Attraction"}
                                    selectedData={data.attractionId}
                                    setSelectedData={(val) => {
                                        // clear selected activity when attraction changes
                                        setData((prev) => ({
                                            ...prev,
                                            attractionId: val,
                                            activityId: "",
                                        }));
                                    }}
                                />
                            </div>

                            <div>
                                <label className="block mb-1">Activity *</label>
                                <SelectDropdown
                                    data={activities}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select Activity"}
                                    selectedData={data.activityId}
                                    setSelectedData={handleSelect("activityId")}
                                />
                            </div>

                            <div>
                                <label className="block mb-1">Vendor *</label>
                                <SelectDropdown
                                    data={vendors}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    bracketValue="vendorCode"
                                    placeholder={"Select Vendor"}
                                    selectedData={data.vendor}
                                    setSelectedData={handleSelect("vendor")}
                                />
                            </div>

                            <div>
                                <label className="block mb-1">Agent *</label>
                                <SelectDropdown
                                    data={agents}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    bracketValue="agentCode"
                                    placeholder={"Select Agent"}
                                    selectedData={data.agent}
                                    setSelectedData={handleSelect("agent")}
                                />
                            </div>

                            <div>
                                <label className="block mb-1">Cost *</label>
                                <input
                                    name="cost"
                                    type="number"
                                    value={data.cost || ""}
                                    onChange={handleChange}
                                    className="border rounded w-full px-3 py-2"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block mb-1">
                                    Selling Price *
                                </label>
                                <input
                                    name="sellingPrice"
                                    type="number"
                                    value={data.sellingPrice || ""}
                                    onChange={handleChange}
                                    className="border rounded w-full px-3 py-2"
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-2 md:col-span-2">
                                <input
                                    id="deduction"
                                    name="amountDeductionRequested"
                                    type="checkbox"
                                    checked={Boolean(
                                        data.amountDeductionRequested
                                    )}
                                    onChange={handleChange}
                                    className="accent-blue-600 w-4 h-4"
                                />
                                <label
                                    htmlFor="deduction"
                                    className="text-sm mt-1"
                                >
                                    Amount Deduction Requested
                                </label>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block mb-1">
                                    Ticket (PDF) *
                                </label>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleFileUpload}
                                    className="w-full"
                                />
                                {file && (
                                    <div className="mt-2 flex items-center gap-3">
                                        <span className="text-sm text-gray-700 break-all">
                                            {file.name}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setFile(null)}
                                            className="text-red-500 underline text-sm"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="">Comment *</label>
                                <textarea
                                    type="text"
                                    value={data.comment || ""}
                                    name="comment"
                                    onChange={handleChange}
                                    placeholder="Enter Comment"
                                />
                            </div>
                        </div>

                        {/* Error display */}
                        {error && (
                            <div className="text-sm text-red-500 p-2 bg-red-50 rounded">
                                {error}
                            </div>
                        )}

                        <div className="flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px] py-2 rounded"
                                type="button"
                                onClick={() => navigate(-1)}
                            >
                                Cancel
                            </button>

                            <button
                                className="w-[140px] px-4 py-2 rounded flex items-center justify-center"
                                disabled={isLoading}
                            >
                                {isLoading ? <BtnLoader /> : "Add"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
// ...existing code...
