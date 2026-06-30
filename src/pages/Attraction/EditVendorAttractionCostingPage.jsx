import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { avatarImg } from "../../assets/images";
import axios from "../../axios";
import { PageLoader } from "../../components";
import ActivityCostingTab from "../../features/Attractions/components/ActivityCostingTab";

function EditVendorAttractionCostingPage({}) {
    const { id, activityId } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const [vendor, setVendor] = useState({});
    const [activities, setActivities] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [seasons, setSeasons] = useState([]);
    const [data, setData] = useState({});
    const [error, setError] = useState("");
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
                `/attractions/activities/${activityId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setData(response.data);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchSeasons();
        fetchVehicles();
        fetchActivity();
    }, []);
    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    EDIT VENDOR ATTRACTION COSTING{" "}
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
                {" "}
                <h1 className="text-[16px] py-2 font-[600] underline pb-4">
                    {data?.name}
                </h1>
                <ActivityCostingTab
                    data={data}
                    activityId={activityId}
                    seasons={seasons}
                    vehicles={vehicles}
                    vendorId={id}
                    isVendor={false}
                />
            </div>
        </div>
    );
}

export default EditVendorAttractionCostingPage;
