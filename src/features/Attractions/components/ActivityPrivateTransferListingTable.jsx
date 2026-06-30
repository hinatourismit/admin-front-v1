import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "../../../axios";

import { PageLoader, Pagination } from "../../../components";
// import BookingsOrdersSingleRow from "./BookingsOrdersSingleRow";

export default function ActivityPrivateTransferListingTable({
    activity,
    ind,
    vehicles,
    setError,
    error,
}) {
    const [dropdownTransferVisible, setDropdownTransferVisible] =
        useState(false);
    const { jwtToken } = useSelector((state) => state.admin);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const rowClass = ind % 2 === 0 ? "bg-blue-100" : "bg-blue-100"; // define the row class based on the index
    const [transfers, setTransfers] = useState([]);
    const fetchAttractionInitialData = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(
                `/attractions/transfers/${activity._id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const transfer = response.data.privateTransfers?.filter(
                (pt) => pt.isRenwed !== true
            );

            setTransfers(transfer || []);
            setIsPageLoading(false);
        } catch (e) {
            console.log(e);
        }
    };
    useEffect(() => {
        if (dropdownTransferVisible === true) {
            fetchAttractionInitialData();
        }
    }, [dropdownTransferVisible]);

    const handleChange = (e, index) => {
        setTransfers((prev) => {
            const updatedPricing = [...prev]; // Create a copy of the previous state array
            updatedPricing[index] = {
                ...updatedPricing[index], // Create a copy of the object at the specified index
                [e.target.name]: e.target.value, // Update the specific property with the new value
            };
            return updatedPricing; // Return the updated array as the new state
        });
    };

    const handleSubmit = async (e, transfer) => {
        try {
            setIsLoading(true);
            setError("");

            await axios.patch(
                "/attractions/activity/private-transfer/update",
                {
                    activityId: activity._id,
                    transferId: transfer._id,
                    vehicleTypeId: transfer.vehicleTypeId,
                    price: transfer.price,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setTransfers((prevTransfers) =>
                prevTransfers.filter((trans) => trans._id !== transfer._id)
            );

            setIsLoading(false);
        } catch (err) {
            console.log(err?.response?.data?.error);
            setError(err?.response?.data?.error);
            setTimeout(() => {
                setError("");
            }, 10000); // Clear error after 10 seconds
            setIsLoading(false);
        }
    };
    console.log(error);
    return (
        <>
            <tr
                className={`border-b border-tableBorderColor text-textColor ${rowClass} w-full bg-green-200 cursor-pointer`}
                onClick={() =>
                    setDropdownTransferVisible(!dropdownTransferVisible)
                }
            >
                <td className="p-3">{activity?.name}</td>{" "}
                <td className="p-3">{activity?.activityType}</td>
            </tr>{" "}
            <tr>
                <td colSpan="3" className="">
                    {isPageLoading ? (
                        <PageLoader />
                    ) : (
                        <div className="w-full ">
                            <table
                                className={`w-full border shadow-lg
                     ${dropdownTransferVisible ? "" : " hidden "}
                    `}
                            >
                                <thead
                                    className={`w-full text-white text-[14px] text-left bg-blue-800`}
                                >
                                    <tr>
                                        <th className="font-[500] p-3">
                                            Vehicle Name
                                        </th>
                                        <th className="font-[500] p-3">
                                            Inital Cost{" "}
                                        </th>
                                        <th className="font-[500] px-20 p-3">
                                            Vehicle Type
                                        </th>
                                        <th className="font-[500] px-20 p-3">
                                            Cost
                                        </th>{" "}
                                        <th className="font-[500] px-20 p-3">
                                            Apply
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {transfers.length < 1 ? (
                                        <tr>
                                            {" "}
                                            <td
                                                colSpan={5}
                                                className="text-center bg-blue-200 text-textColor border-b"
                                            >
                                                No VehicleType Found
                                            </td>
                                        </tr>
                                    ) : (
                                        <>
                                            {transfers?.map(
                                                (transfer, index) => {
                                                    // define the row class based on the index
                                                    return (
                                                        <>
                                                            {" "}
                                                            <tr
                                                                className={`border-b border-tableBorderColor text-textColor  bg-blue-200 h-[10px]`}
                                                            >
                                                                <td className="p-3">
                                                                    {
                                                                        transfer?.name
                                                                    }
                                                                </td>{" "}
                                                                <td className="p-3">
                                                                    {
                                                                        transfer?.cost
                                                                    }
                                                                </td>
                                                                <td className="p-3  w-[35px]">
                                                                    <select
                                                                        name="vehicleTypeId"
                                                                        value={
                                                                            transfer?.vehicleTypeId ||
                                                                            ""
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            handleChange(
                                                                                e,
                                                                                index
                                                                            )
                                                                        }
                                                                        id=""
                                                                        required
                                                                        className="capitalize bg-white "
                                                                    >
                                                                        <option
                                                                            value=""
                                                                            hidden
                                                                        >
                                                                            Select
                                                                            Vehicle
                                                                        </option>
                                                                        {vehicles?.map(
                                                                            (
                                                                                vehicle,
                                                                                index
                                                                            ) => {
                                                                                return (
                                                                                    <option
                                                                                        value={
                                                                                            vehicle?._id
                                                                                        }
                                                                                        key={
                                                                                            index
                                                                                        }
                                                                                        className="capitalize"
                                                                                    >
                                                                                        {
                                                                                            vehicle?.name
                                                                                        }
                                                                                    </option>
                                                                                );
                                                                            }
                                                                        )}
                                                                    </select>
                                                                </td>
                                                                <td className=" w-[20px]  p-3">
                                                                    <input
                                                                        type="number"
                                                                        name="price"
                                                                        value={
                                                                            transfer.cost
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            handleChange(
                                                                                e,
                                                                                ind
                                                                            )
                                                                        }
                                                                        required
                                                                        className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                                                    />
                                                                </td>
                                                                <td
                                                                    className="p-3 flex justify-center items-center"
                                                                    onClick={(
                                                                        e
                                                                    ) => {
                                                                        handleSubmit(
                                                                            e,
                                                                            transfer
                                                                        );
                                                                    }}
                                                                >
                                                                    <button className="w-[50px] bg-green-500">
                                                                        Apply{" "}
                                                                    </button>
                                                                </td>
                                                            </tr>{" "}
                                                        </>
                                                    );
                                                }
                                            )}
                                        </>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </td>
            </tr>
        </>
    );
}
