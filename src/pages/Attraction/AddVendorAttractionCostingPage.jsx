import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { avatarImg } from "../../assets/images";
import axios from "../../axios";
import { PageLoader, SelectDropdown } from "../../components";
import ActivityCostingTab from "../../features/Attractions/components/ActivityCostingTab";

function AddVendorAttractionCostingPage({}) {
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const [vendor, setVendor] = useState({});
    const [vehicles, setVehicles] = useState([]);
    const [seasons, setSeasons] = useState([]);
    const [data, setData] = useState({
        activityId: "",
        attractionId: "",
    });
    const [error, setError] = useState("");
    const [attractions, setAttractions] = useState([]);
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const fetchSeasons = async () => {
        try {
            const response = await axios.get(`/season/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setSeasons(response.data.seasons);
        } catch (err) {}
    };

    const fetchVehicles = async () => {
        try {
            const response = await axios.get(`/transfer/veh/all`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setVehicles(
                response.data.map((vh) => {
                    return {
                        ...vh,
                        price: 0,
                    };
                })
            );
        } catch (err) {
            console.log(err);
        }
    };

    const fetchActivity = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/orders/attraction/activities/list/${data?.attractionId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setActivities(response.data);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchAttraction = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(`/orders/attraction/list`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setAttractions(response.data);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchActivityData = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/activities/${data.activityId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setData((prev) => {
                return { ...prev, ...response.data };
            });

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchSeasons();
        fetchVehicles();
        fetchAttraction();
    }, []);

    useEffect(() => {
        if (data.attractionId) {
            fetchActivity();
        }
    }, [data.attractionId]);

    useEffect(() => {
        if (data.activityId) {
            fetchActivityData();
        }
    }, [data.activityId]);
    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    ADD VENDOR ATTRACTION COSTING{" "}
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/attractions" className="text-textColor">
                        {"Attractions"}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to={`/attractions/vendors`}
                        className="text-textColor"
                    >
                        {"Vendors"}
                    </Link>
                </div>
            </div>{" "}
            <div className="p-6 bg-white ">
                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label htmlFor=""> Attractions</label>
                        <div className="">
                            <SelectDropdown
                                data={attractions}
                                setData={setAttractions}
                                displayName={"title"}
                                selectedData={data.attractionId}
                                setSelectedData={(value) => {
                                    setData((prev) => {
                                        return {
                                            ...prev,
                                            ["attractionId"]: value,
                                        };
                                    });
                                    setActivities([]);
                                }}
                                valueName={"_id"}
                                randomIndex={"title"}
                                disabled={false}
                                addNewButton={false}
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="">Activites</label>
                        <div className="">
                            <SelectDropdown
                                data={activities}
                                setData={setActivities}
                                displayName={"name"}
                                selectedData={data.activityId}
                                setSelectedData={(value) =>
                                    setData((prev) => {
                                        return {
                                            ...prev,
                                            ["activityId"]: value,
                                        };
                                    })
                                }
                                valueName={"_id"}
                                randomIndex={"name"}
                                disabled={false}
                                addNewButton={false}
                            />
                        </div>
                    </div>
                </div>
                <ActivityCostingTab
                    data={data}
                    activityId={data.activityId}
                    seasons={seasons}
                    vehicles={vehicles}
                    vendorId={id}
                    isVendor={false}
                />
            </div>
        </div>
    );
}

export default AddVendorAttractionCostingPage;
