import React from "react";
import { useState } from "react";
import { useRef } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import axios from "../../../axios";
import { BtnLoader, SelectDropdown } from "../../../components";
import { useHandleClickOutside } from "../../../hooks";

export default function AccountSettingModal({
    setAccountChart,
    selectedSettings,
    chartAccounts,
    setIsModalOpen,
    groups,
}) {
    const [formData, setFormData] = useState({
        accountId: "",
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => {
        setIsModalOpen(false);
    });
    const { ticketId } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const handleDetailsChange = ({ name, value }) => {
        setFormData((prev) => {
            return { ...prev, [name]: value };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();

            setError("");
            setIsLoading(true);

            const response = await axios.patch(
                `/account/chart-settings/upsert`,
                {
                    configName: selectedSettings?.configName,
                    configNumber: selectedSettings?.configNumber,
                    type: selectedSettings?.type,
                    ...formData,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setAccountChart((prev) => {
                // Find the index of the reseller based on configNumber
                const index = prev.findIndex(
                    (reseller) =>
                        reseller?.configNumber ===
                        selectedSettings?.configNumber
                );

                // Find the chart account by its ID
                const account =
                    selectedSettings?.type === "coa"
                        ? chartAccounts.find(
                              (account) => account?._id === formData?.accountId
                          )
                        : groups.find(
                              (account) => account?._id === formData?.accountId
                          );

                if (index === -1 || !account) {
                    return prev; // Return previous state if no index found or no chartAccount found
                }

                const updatedResellers = [...prev];
                updatedResellers[index] = {
                    ...prev[index],
                    account: {
                        _id: account._id,
                        name: account.name,
                    },
                };

                return updatedResellers;
            });

            setIsLoading(false);
            setIsModalOpen(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full h-[30vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Add Account Settings</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form action="" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor=""> Account *</label>
                            <SelectDropdown
                                data={
                                    selectedSettings?.type === "coa"
                                        ? chartAccounts
                                        : groups
                                }
                                valueName={"_id"}
                                displayName={"name"}
                                placeholder="Select  Account"
                                selectedData={formData.accountId || ""}
                                setSelectedData={(val) => {
                                    handleDetailsChange({
                                        name: "accountId",
                                        value: val,
                                    });
                                }}
                                // disabled={!isEditPermission}
                            />
                        </div>
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button className="w-[160px]">
                                {isLoading ? <BtnLoader /> : "Add "}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
