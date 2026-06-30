import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { avatarImg } from "../../assets/images";
import axios from "../../axios";
import { PageLoader } from "../../components";

function AttractionVendorActivitiesPage({}) {
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const [vendor, setVendor] = useState({});
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const fetchActivity = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/attractions/costing/vendor/${id}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            const { vendor, activities } = response.data;

            setVendor(vendor);
            setActivities(activities);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        fetchActivity();
    }, []);
    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    VENDOR ATTRACTION ACTIVITIES{" "}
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
            {isPageLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6 ">
                    <div className="flex items-center justify-between  p-2 bg-white">
                        <div className="flex items-center gap-[15px] ">
                            <div className="w-[45px] h-[45px] rounded-full overflow-hidden">
                                <img
                                    src={avatarImg}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <span className="block font-[600] text-lg">
                                    {vendor?.name} - {vendor?.vendorCode}
                                </span>
                                <span className="block text-sm text-grayColor">
                                    {vendor?.b2bUserId?.companyName}
                                </span>
                                <span className="block text-sm text-grayColor">
                                    {vendor?.b2bUserId?.website}
                                </span>
                            </div>
                        </div>
                        <Link
                            to={`activity`}
                        >
                          
                            <button
                                className="flex items-center gap-[8px] px-3"
                                // onClick={() => setIsAmenityModalOpen(true)}
                            >
                                + Add New
                            </button>{" "}
                        </Link>{" "}
                    </div>
                    <div className="overflow-x-auto bg-white">
                        <table className="w-full ">
                            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                <tr>
                                    <th className="font-[500] p-3">Activity</th>
                                    <th className="font-[500] p-3">
                                        Activity Type
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {activities?.map((activity, index) => {
                                    return (
                                        <tr
                                            key={index}
                                            className="border-b border-tableBorderColor"
                                        >
                                            {" "}
                                            <td className="p-3">
                                                <Link
                                                    to={`activity/${activity?._id}`}
                                                    className="text-blue-500 underline"
                                                >
                                                    {activity?.name || "N/A"}
                                                </Link>{" "}
                                            </td>
                                            <td className="p-3 capitalize">
                                                {activity?.activityType ||
                                                    "N/A"}
                                            </td>{" "}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>{" "}
                </div>
            )}
        </div>
    );
}

export default AttractionVendorActivitiesPage;
