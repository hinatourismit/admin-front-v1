import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "../../../axios";
import { BtnLoader, PageLoader } from "../../../components";
import ActivityCostingTable from "./ActivityCostingTable";
import ActivityPrivateCostingTable from "./ActivityPrivateCostingTable";
import ActivitySharedCostingTable from "./ActivitySharedCostingTable";

function ActivityCostingTab({
    data,
    activityId,
    seasons,
    vehicles,
    vendorId,
    isVendor = true,
}) {
    const [vendors, setVendors] = useState([]);
    const { jwtToken } = useSelector((state) => state.admin);
    const [ticketCosting, setTicketCosting] = useState([]);
    const [sharedTransferCosting, setSharedTransferCosting] = useState([]);
    const [privateTransferCosting, setPrivateTransferCosting] = useState([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const navigate = useNavigate();

    const fetchVendors = async () => {
        try {
            const response = await axios.get(`/vendor/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setVendors(response?.data?.vendors);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchActivity = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/costing/all/${activityId}?vendorId=${
                    vendorId || ""
                }`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            const {
                ticketCosting,
                privateTransferCosting,
                sharedTransferCosting,
            } = response.data;

            setTicketCosting(ticketCosting || []);
            setSharedTransferCosting(
                Array.isArray(sharedTransferCosting)
                    ? sharedTransferCosting
                    : []
            );
            setPrivateTransferCosting(privateTransferCosting || []);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchVendors();
    }, []);

    useEffect(() => {
        if (activityId) {
            fetchActivity();
        }
    }, [activityId]);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            if (!vendorId) {
                await axios.patch(
                    `/attractions/costing/update/${activityId}`,
                    {
                        ticketCosting,
                        sharedTransferCosting,
                        privateTransferCosting,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else {
                await axios.patch(
                    `/attractions/costing/vendor/${vendorId}/update/${activityId}`,
                    {
                        ticketCosting,
                        sharedTransferCosting,
                        privateTransferCosting,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            }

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

    return (
        <>
            {isPageLoading ? (
                <PageLoader />
            ) : (
                <>
                    <div>
                        <form action="" onSubmit={handleSubmit}>
                            <div className="mt-2">
                                {data.activityType === "normal" &&
                                    // attraction.bookingType === "booking" &&
                                    data.base === "person" && (
                                        <>
                                            <h1 className="text-[16px] py-2 font-[600] underline pb-4">
                                                Price
                                            </h1>
                                            <ActivityCostingTable
                                                setPricing={setTicketCosting}
                                                pricing={ticketCosting}
                                                seasons={seasons}
                                                vendors={vendors}
                                                type={"vendor"}
                                                isVendor={isVendor}
                                            />
                                        </>
                                    )}
                            </div>
                            {data.isSharedTransferAvailable && (
                                <div className="mt-2">
                                    <h1 className="text-[16px] py-2 font-[600] underline  pb-4">
                                        Shared Transfer Price
                                    </h1>
                                    <ActivitySharedCostingTable
                                        setPricing={setSharedTransferCosting}
                                        pricing={sharedTransferCosting}
                                        seasons={seasons}
                                        vendors={vendors}
                                        type={"vendor"}
                                        isVendor={isVendor}
                                    />{" "}
                                </div>
                            )}
                            <div className="mt-5">
                                {data.isPrivateTransferAvailable && (
                                    <div className="mt-2">
                                        <h1 className="text-[16px] py-2 font-[600] underline  pb-4">
                                            Private Transfer Price
                                        </h1>
                                        <ActivityPrivateCostingTable
                                            vehicles={vehicles}
                                            pricing={privateTransferCosting}
                                            setPricing={
                                                setPrivateTransferCosting
                                            }
                                            vendors={vendors}
                                            seasons={seasons}
                                            type={"vendor"}
                                            isVendor={isVendor}
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                <button
                                    className="bg-slate-300 text-textColor px-[15px]"
                                    type="button"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancel
                                </button>
                                <button className="w-[150px]">
                                    {isLoading ? <BtnLoader /> : "Update Cost"}
                                </button>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </>
    );
}

export default ActivityCostingTab;
