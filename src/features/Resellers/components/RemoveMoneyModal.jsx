import React, { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { MdClose, MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import axios from "../../../axios";
import { BtnLoader, SelectDropdown } from "../../../components";
import { useHandleClickOutside } from "../../../hooks";

export default function RemoveMoenyModal({
    setIsRemoveMoneyModalOpen,
    setData,
    data,
    isAccounts,
}) {
    const [formData, setFormData] = useState({
        amount: "",
        referenceNo: "",
        paymentProcessor: "",
        companyBankId: "",
        note: "",
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [banks, setBanks] = useState([]);
    const [files, setFiles] = useState([]);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => {
        setIsRemoveMoneyModalOpen(false);
    });
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setFormData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handlePdfChange = (event) => {
        const newFiles = Array.from(event.target.files);
        const newUrls = newFiles.map((file) => URL.createObjectURL(file));

        setFiles((prevFiles) => [...newFiles]);
    };

    useEffect(() => {
        const fetchBankNames = async () => {
            try {
                const response = await axios.get(
                    "/company/bank-info/all/names",
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
                setBanks(response.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchBankNames();
    }, []);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setError("");
            setIsLoading(true);

            const formDataSet = new FormData();
            formDataSet.append("resellerId", id);

            // Assuming formData is an object with the following fields
            formDataSet.append("amount", formData.amount);
            formDataSet.append("referenceNo", formData.referenceNo);
            formDataSet.append("paymentProcessor", formData.paymentProcessor);
            formDataSet.append("companyBankId", formData?.companyBankId || "");
            formDataSet.append("note", formData.note);

            if (files) {
                formDataSet.append("image", files[0]); // 'image' is the field name expected on the server
            }

            if (isAccounts) {
                const response = await axios.post(
                    "/wallets/b2b/accounts/remove-money",
                    formDataSet,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );

                setData((prev) => {
                    return {
                        ...prev,
                        balance: response?.data?.balance,
                        creditAmount: response?.data?.creditAmount,
                        creditUsed: response?.data?.creditUsed,
                    };
                });
            } else {
                const response = await axios.post(
                    "/wallets/b2b/remove-money",
                    formDataSet,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );

                // setData((prev) => {
                //     return {
                //         ...prev,
                //         balance: response?.data?.balance,
                //     };
                // });
            }

            setIsLoading(false);
            setIsRemoveMoneyModalOpen(false);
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
                className="bg-[#fff] w-full max-h-[90vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Remove Money</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsRemoveMoneyModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form action="" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="">Payment Processor *</label>
                            <select
                                name="paymentProcessor"
                                value={formData?.paymentProcessor || ""}
                                onChange={handleChange}
                                id=""
                            >
                                <option value="" hidden>
                                    Select Payment Processor
                                </option>
                                <option value="bank">Bank</option>
                                <option value="cash-in-hand">
                                    Cash In Hand
                                </option>
                            </select>
                        </div>
                        <div className="">
                            <label htmlFor="">Amount *</label>
                            <input
                                type="number"
                                placeholder="Enter amount"
                                name="amount"
                                onChange={handleChange}
                                value={formData.amount || ""}
                                required
                            />
                            <span className="block text-sm mt-1 text-grayColor">
                                Select current{" "}
                                <span
                                    className="text-blue-500 font-[600] cursor-pointer"
                                    onClick={() => {
                                        if (data.balance > 0) {
                                            setFormData((prev) => {
                                                return {
                                                    ...prev,
                                                    amount: data.balance,
                                                };
                                            });
                                        }
                                    }}
                                >
                                    wallet balance
                                </span>{" "}
                                of the reseller.
                            </span>
                        </div>{" "}
                        {formData.paymentProcessor === "bank" && (
                            <>
                                <div className="mt-4">
                                    <label htmlFor="">Bank Name *</label>
                                    <SelectDropdown
                                        data={banks}
                                        placeholder="Select Bank"
                                        displayName={"bankName"}
                                        valueName="_id"
                                        selectedData={formData.companyBankId}
                                        setSelectedData={(val) => {
                                            setFormData((prev) => {
                                                return {
                                                    ...prev,
                                                    companyBankId: val,
                                                };
                                            });
                                        }}
                                    />
                                </div>
                                <div className="mt-4">
                                    <label htmlFor="">Reference No *</label>
                                    <input
                                        type="text"
                                        placeholder="Enter reference number"
                                        name="referenceNo"
                                        value={formData.referenceNo || ""}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </>
                        )}
                        <div className="mt-4">
                            <label htmlFor="">Note</label>
                            <input
                                type="text"
                                placeholder="Enter note"
                                name="note"
                                onChange={handleChange}
                                value={formData.note || ""}
                            />
                        </div>
                        <div className="mt-4">
                            <label htmlFor="">Upload </label>
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={handlePdfChange}
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-10 pt-5">
                            {files.map((url, index) => {
                                console.log(url);
                                const fileExtension = url?.name
                                    ?.split(".")
                                    ?.pop()
                                    ?.toLowerCase();

                                // Check if the file is an image or PDF by extension
                                const isImage = [
                                    "jpg",
                                    "jpeg",
                                    "png",
                                    "gif",
                                    "bmp",
                                    "webp",
                                ].includes(fileExtension);
                                const isPdf = fileExtension === "pdf";

                                return (
                                    <div
                                        key={index}
                                        className="relative flex justify-center items-center group"
                                    >
                                        {isImage && (
                                            <img
                                                src={URL.createObjectURL(url)}
                                                alt={`file-${index}`}
                                                className="object-contain"
                                                width="200"
                                                height="200"
                                            />
                                        )}
                                        {isPdf && (
                                            <embed
                                                src={URL.createObjectURL(url)}
                                                type="application/pdf"
                                                width="200"
                                                height="200"
                                                className="object-contain"
                                            />
                                        )}
                                        <button
                                            onClick={() => handleDelete(index)}
                                            className="absolute flex items-center justify-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 text-white p-3 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <MdDelete />
                                        </button>
                                    </div>
                                );
                            })}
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
                                onClick={() => setIsRemoveMoneyModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button className="w-[160px]">
                                {isLoading ? <BtnLoader /> : "Remove Money"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
