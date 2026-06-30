import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";

import { avatarImg } from "../../../assets/images";
import axios from "../../../axios";
import { config } from "../../../constants";

export default function VendorProductTableRow({ reseller }) {
    console.log("ResellersTableRow", reseller);
    const [status, setStatus] = useState(reseller?.status);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isStatusLoading, setIsStatusLoading] = useState(false);

    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);

    return (
        <>
            <tr className="border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9]">
                <td className="p-3">{reseller?.vendorCode}</td>
                <td className="p-3">
                    <div className="flex items-center gap-[10px]">
                        <img
                            src={
                                reseller?.avatar
                                    ? config.SERVER_URL + reseller?.avatar
                                    : avatarImg
                            }
                            alt=""
                            className="w-[40px] rounded-full h-[40px]"
                        />
                        <div>
                            <span>{reseller?.b2bUserId?.companyName}</span>
                            <span className="block text-sm text-grayColor">
                                {reseller?.b2bUserId?.website}
                            </span>
                        </div>
                    </div>
                </td>
                <td className="p-3">
                    <span className="block">{reseller?.name}</span>
                    <span className="text-grayColor block">
                        {reseller?.email}
                    </span>
                </td>
                <td className="p-3 capitalize">
                    {reseller?.b2bUserId?.country?.countryName}
                </td>
                <td className="p-3">
                    {reseller?.country?.phonecode} {reseller?.phoneNumber}
                </td>
                <td className="p-3">
                    <Link
                        to={`${reseller?._id}`}
                        className="text-blue-500 underline"
                    >
                        view
                    </Link>{" "}
                </td>
            </tr>
            {/* {isModalOpen ? (
                <AddApproveMarkupModal
                    setStatus={setStatus}
                    status={status}
                    resellerId={reseller._id}
                    setIsModalOpen={setIsModalOpen}
                />
            ) : null} */}
        </>
    );
}
