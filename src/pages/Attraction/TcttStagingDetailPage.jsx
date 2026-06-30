import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import { BtnLoader, PageLoader } from "../../components";
import { toast } from "../../utils/toast";

export default function TcttStagingDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);
    const authHeader = { headers: { Authorization: `Bearer ${jwtToken}` } };

    const [attraction, setAttraction] = useState(null);
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // modal: null | "import" | "map"
    const [mode, setMode] = useState(null);

    // import form
    const [categories, setCategories] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [importForm, setImportForm] = useState({ destinationId: "", categoryId: "" });

    // map form
    const [attractionSearch, setAttractionSearch] = useState("");
    const [attractionResults, setAttractionResults] = useState([]);
    const [selectedHinaAttraction, setSelectedHinaAttraction] = useState(null);
    const [hinaActivities, setHinaActivities] = useState([]);
    const [activityMappings, setActivityMappings] = useState({}); // tcttPublicId -> {action, hinaActivityId}

    const fetchDetail = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get(`/attractions/tctt/attractions/${id}`, authHeader);
            setAttraction(res?.data?.attraction || null);
            setActivities(res?.data?.activities || []);
            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            toast.error(err?.response?.data?.error || "Failed to load staged attraction");
        }
    };

    useEffect(() => {
        fetchDetail();
    }, [id]);

    // ---- import ----
    const openImport = async () => {
        setMode("import");
        try {
            const [cat, dest] = await Promise.all([
                axios.get(`/attractions/categories/all`, authHeader),
                axios.get(`/destinations/all`, authHeader),
            ]);
            setCategories(cat?.data?.categories || []);
            setDestinations(dest?.data?.destinations || dest?.data || []);
        } catch (err) {
            toast.error("Failed to load destinations/categories");
        }
    };

    const submitImport = async () => {
        if (!importForm.destinationId || !importForm.categoryId) {
            return toast.error("Destination and category are required");
        }
        try {
            setSubmitting(true);
            await axios.post(`/attractions/tctt/attractions/${id}/import`, importForm, authHeader);
            toast.success("Imported as a new Hina attraction");
            setSubmitting(false);
            setMode(null);
            fetchDetail();
        } catch (err) {
            setSubmitting(false);
            toast.error(err?.response?.data?.error || "Import failed");
        }
    };

    // ---- map ----
    const openMap = () => {
        setMode("map");
        // default each staging activity to import-new
        const init = {};
        activities.forEach((a) => (init[a.tcttPublicId] = { action: "import-new", hinaActivityId: "" }));
        setActivityMappings(init);
    };

    const searchHinaAttractions = async () => {
        try {
            const res = await axios.get(
                `/attractions/all?skip=0&limit=10&search=${attractionSearch}`,
                authHeader
            );
            setAttractionResults(res?.data?.attractions || []);
        } catch (err) {
            toast.error("Attraction search failed");
        }
    };

    const selectHinaAttraction = async (a) => {
        setSelectedHinaAttraction(a);
        try {
            const res = await axios.get(`/attractions/single/${a._id}`, authHeader);
            setHinaActivities(res?.data?.activities || res?.data?.attraction?.activities || []);
        } catch (err) {
            setHinaActivities([]);
            toast.error("Failed to load that attraction's activities");
        }
    };

    const submitMap = async () => {
        if (!selectedHinaAttraction) return toast.error("Select a Hina attraction to map to");
        const activityMappingsArr = activities.map((a) => ({
            tcttActivityId: a.tcttPublicId,
            action: activityMappings[a.tcttPublicId]?.action || "skip",
            hinaActivityId: activityMappings[a.tcttPublicId]?.hinaActivityId || undefined,
        }));
        // guard: "map" rows need a hina activity
        const missing = activityMappingsArr.find((m) => m.action === "map" && !m.hinaActivityId);
        if (missing) return toast.error(`Pick a Hina activity for TCTT activity ${missing.tcttActivityId}`);

        try {
            setSubmitting(true);
            await axios.post(
                `/attractions/tctt/attractions/${id}/map`,
                { hinaAttractionId: selectedHinaAttraction._id, activityMappings: activityMappingsArr },
                authHeader
            );
            toast.success("Mapped to existing attraction");
            setSubmitting(false);
            setMode(null);
            fetchDetail();
        } catch (err) {
            setSubmitting(false);
            toast.error(err?.response?.data?.error || "Mapping failed");
        }
    };

    // ---- unmap ----
    const submitUnmap = async () => {
        if (!window.confirm("Unmap this attraction? Imported records are removed (deactivated if ordered).")) return;
        try {
            setSubmitting(true);
            await axios.post(`/attractions/tctt/attractions/${id}/unmap`, {}, authHeader);
            toast.success("Unmapped");
            setSubmitting(false);
            fetchDetail();
        } catch (err) {
            setSubmitting(false);
            toast.error(err?.response?.data?.error || "Unmap failed");
        }
    };

    if (isLoading) return <PageLoader />;
    if (!attraction) return <div className="p-6">Attraction not found</div>;

    const isUnmapped = attraction.mappingStatus === "unmapped";

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">TCTT — {attraction.title}</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/attractions/tctt" className="text-textColor">TCTT Catalog </Link>
                    <span>{">"} </span>
                    <span>{attraction.title}</span>
                </div>
            </div>

            <div className="p-6 space-y-6">
                <div className="bg-white rounded shadow-sm p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <div className="text-sm text-grayColor">TCTT Id: {attraction.tcttPublicId}</div>
                            <div className="mt-1 text-sm">
                                Status:{" "}
                                <span className="font-medium">{attraction.mappingStatus}</span>
                                {attraction.hinaAttraction?.title && (
                                    <span className="text-grayColor"> → {attraction.hinaAttraction.title}</span>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {isUnmapped ? (
                                <>
                                    <button className="px-4 h-[35px] rounded border text-sm" onClick={openImport}>
                                        Import as new
                                    </button>
                                    <button className="px-4 h-[35px] rounded bg-primaryColor text-white text-sm" onClick={openMap}>
                                        Map to existing
                                    </button>
                                </>
                            ) : (
                                <button
                                    className="px-4 h-[35px] rounded bg-[#f1556c] text-white text-sm disabled:opacity-60"
                                    onClick={submitUnmap}
                                    disabled={submitting}
                                >
                                    {submitting ? <BtnLoader /> : "Unmap"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded shadow-sm">
                    <div className="border-b border-dashed p-4 font-medium">Activities ({activities.length})</div>
                    <table className="w-full text-sm">
                        <thead className="bg-[#f9fafb] text-left text-[13px] text-grayColor">
                            <tr>
                                <th className="px-4 py-3 font-medium">TCTT Id</th>
                                <th className="px-4 py-3 font-medium">Name</th>
                                <th className="px-4 py-3 font-medium">Type</th>
                                <th className="px-4 py-3 font-medium">From (hint)</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activities.map((a) => (
                                <tr key={a._id} className="border-t">
                                    <td className="px-4 py-3">{a.tcttPublicId}</td>
                                    <td className="px-4 py-3">{a.activityName}</td>
                                    <td className="px-4 py-3">{a.activityType}</td>
                                    <td className="px-4 py-3">
                                        {a.adultLowPrice != null ? `AED ${a.adultLowPrice}` : "-"}
                                    </td>
                                    <td className="px-4 py-3">{a.mappingStatus}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Import modal */}
            {mode === "import" && (
                <Modal title="Import as new Hina attraction" onClose={() => setMode(null)}>
                    <label className="block text-sm mb-1">Destination *</label>
                    <select
                        className="w-full h-[40px] rounded border px-3 text-sm mb-4"
                        value={importForm.destinationId}
                        onChange={(e) => setImportForm((p) => ({ ...p, destinationId: e.target.value }))}
                    >
                        <option value="" disabled hidden>Select destination</option>
                        {destinations.map((d) => (
                            <option key={d._id} value={d._id}>{d.name}</option>
                        ))}
                    </select>
                    <label className="block text-sm mb-1">Category *</label>
                    <select
                        className="w-full h-[40px] rounded border px-3 text-sm mb-4"
                        value={importForm.categoryId}
                        onChange={(e) => setImportForm((p) => ({ ...p, categoryId: e.target.value }))}
                    >
                        <option value="" disabled hidden>Select category</option>
                        {categories.map((c) => (
                            <option key={c._id} value={c._id}>{c.categoryName}</option>
                        ))}
                    </select>
                    <div className="flex justify-end gap-2">
                        <button className="px-4 h-[35px] rounded border text-sm" onClick={() => setMode(null)}>Cancel</button>
                        <button className="px-4 h-[35px] rounded bg-primaryColor text-white text-sm disabled:opacity-60" onClick={submitImport} disabled={submitting}>
                            {submitting ? <BtnLoader /> : "Import"}
                        </button>
                    </div>
                </Modal>
            )}

            {/* Map modal */}
            {mode === "map" && (
                <Modal title="Map to existing Hina attraction" onClose={() => setMode(null)} maxWidth="max-w-[860px]">
                    <div className="flex gap-2 mb-3">
                        <input
                            className="flex-1 h-[40px] rounded border px-3 text-sm"
                            placeholder="Search Hina attractions"
                            value={attractionSearch}
                            onChange={(e) => setAttractionSearch(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && searchHinaAttractions()}
                        />
                        <button className="px-4 h-[40px] rounded border text-sm" onClick={searchHinaAttractions}>Search</button>
                    </div>

                    {!selectedHinaAttraction ? (
                        <div className="max-h-[180px] overflow-y-auto border rounded mb-3">
                            {attractionResults.map((a) => (
                                <button
                                    key={a._id}
                                    className="block w-full text-left px-3 py-2 text-sm hover:bg-[#f3f6f9] border-b"
                                    onClick={() => selectHinaAttraction(a)}
                                >
                                    {a.title}
                                </button>
                            ))}
                            {attractionResults.length === 0 && (
                                <div className="px-3 py-2 text-sm text-grayColor">No results — search above.</div>
                            )}
                        </div>
                    ) : (
                        <div className="mb-3 flex items-center justify-between rounded border px-3 py-2 text-sm">
                            <span>Mapping to: <b>{selectedHinaAttraction.title}</b></span>
                            <button className="text-blue-500" onClick={() => { setSelectedHinaAttraction(null); setHinaActivities([]); }}>change</button>
                        </div>
                    )}

                    {selectedHinaAttraction && (
                        <div className="mb-4">
                            <div className="text-sm font-medium mb-2">Per-activity action</div>
                            <div className="space-y-2 max-h-[220px] overflow-y-auto">
                                {activities.map((a) => {
                                    const m = activityMappings[a.tcttPublicId] || { action: "import-new" };
                                    return (
                                        <div key={a._id} className="flex items-center gap-2 text-sm">
                                            <span className="flex-1 min-w-0 truncate" title={a.activityName}>{a.activityName}</span>
                                            <select
                                                className="h-[34px] w-[110px] shrink-0 rounded border px-2"
                                                value={m.action}
                                                onChange={(e) =>
                                                    setActivityMappings((prev) => ({
                                                        ...prev,
                                                        [a.tcttPublicId]: { ...m, action: e.target.value },
                                                    }))
                                                }
                                            >
                                                <option value="map">Map (dedupe)</option>
                                                <option value="import-new">Import new</option>
                                                <option value="skip">Skip</option>
                                            </select>
                                            {m.action === "map" && (
                                                <select
                                                    className="h-[34px] w-[200px] shrink-0 rounded border px-2 truncate"
                                                    value={m.hinaActivityId || ""}
                                                    onChange={(e) =>
                                                        setActivityMappings((prev) => ({
                                                            ...prev,
                                                            [a.tcttPublicId]: { ...m, hinaActivityId: e.target.value },
                                                        }))
                                                    }
                                                >
                                                    <option value="" disabled hidden>
                                                        Hina activity…
                                                    </option>
                                                    {hinaActivities.map((h) => (
                                                        <option key={h._id} value={h._id}>{h.name}</option>
                                                    ))}
                                                </select>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-2">
                        <button className="px-4 h-[35px] rounded border text-sm" onClick={() => setMode(null)}>Cancel</button>
                        <button className="px-4 h-[35px] rounded bg-primaryColor text-white text-sm disabled:opacity-60" onClick={submitMap} disabled={submitting || !selectedHinaAttraction}>
                            {submitting ? <BtnLoader /> : "Map"}
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function Modal({ title, onClose, children, maxWidth = "max-w-[520px]" }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
            <div className={`w-full ${maxWidth} rounded bg-white p-5 shadow-lg`} onClick={(e) => e.stopPropagation()}>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-medium">{title}</h2>
                    <button className="text-grayColor" onClick={onClose}>✕</button>
                </div>
                {children}
            </div>
        </div>
    );
}
