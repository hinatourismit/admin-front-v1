import React, { useEffect, useRef, useState } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { useHandleClickOutside, useImageChange } from "../../hooks";
import { BtnLoader, PageLoader } from "../../components";
import axios from "../../axios";
import { config } from "../../constants";
import { TiTick } from "react-icons/ti";

export default function SalesRepresentativeResellerModal({
    setIsModal,
    selectedListId,
}) {
    const wrapperRef = useRef();
    const [listing, setListing] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchLists = async (id) => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/access/reseller/list/${selectedListId}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            console.log(response.data.resellers, "response.data.resellers");
            setListing(response.data.resellers);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchLists();
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-[1000px] max-h-[90vh] rounded max-w-[600px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4 ">
                    <h2 className="font-medium ">View Resellers </h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsModal(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                {isLoading ? (
                    <PageLoader />
                ) : (
                    <div className="p-5 gap-5 w-full">
                        {listing?.map((list) => {
                            return (
                                <div
                                    key={list?._id}
                                    className="flex items-center justify-start"
                                >
                                    {list?.agentCode}- {list?.companyName}(
                                    {list?.email}){" "}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
