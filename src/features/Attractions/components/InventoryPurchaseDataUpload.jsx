import React, { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { MdClose, MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import axios from "../../../axios";
import { BtnLoader, SelectDropdown } from "../../../components";
import { useHandleClickOutside } from "../../../hooks";
import { toast } from "../../../utils/toast";

export default function InventoryPurchaseDataUpload({
    selectedInventory,
    setIsInventoryModal,
}) {
    const [data, setData] = useState({
        activityId: selectedInventory || "",
        vendorId: "",
        totalAmount: "",
        netAmount: "",
        vatAmount: "",
        govtChargeAmount: "",
        quantity: "",
    });
    const [pdfFiles, setPdfFiles] = useState([]);
    const [fileUrls, setFileUrls] = useState([]);
    const { id } = useParams();
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [vendors, setVendors] = useState([]);
    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => {
        setIsModalOpen(false);
    });

    const handlePdfChange = (event) => {
        const newFiles = Array.from(event.target.files);
        const newUrls = newFiles.map((file) => URL.createObjectURL(file));

        setPdfFiles((prevFiles) => [...prevFiles, ...newFiles]);
        setFileUrls((prevUrls) => [...prevUrls, ...newUrls]);
    };

    const handleDelete = (index) => {
        // Remove the file URL and file object from their respective states
        setFileUrls((prevUrls) => prevUrls.filter((_, i) => i !== index));
        setPdfFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    };

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchList = async () => {
        try {
            const response = await axios.get(`/vendor/all/list`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            setVendors(response?.data?.vendors);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    useEffect(() => {
        if (!data.netAmount) return;

        setData((prev) => {
            const netAmount = Number(prev.netAmount) || 0;
            const vatAmount = 0.05 * netAmount; // 5% VAT
            const totalAmount = 0.05 * netAmount + netAmount;

            return {
                ...prev,
                vatAmount: parseFloat(vatAmount.toFixed(2)),
                totalAmount: parseFloat(totalAmount.toFixed(2)),
            };
        });
    }, [data.netAmount]);

    useEffect(() => {
        if (!data.totalAmount) return;

        setData((prev) => {
            const totalAmount = Number(prev.totalAmount) || 0;

            const vatAmount = (totalAmount * 5) / 105; // extracting 5% VAT from total
            const netAmount = totalAmount - vatAmount;

            return {
                ...prev,
                vatAmount: parseFloat(vatAmount.toFixed(2)),
                netAmount: parseFloat(netAmount.toFixed(2)),
            };
        });
    }, [data.totalAmount]);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();

            setError("");
            setIsLoading(true);
            console.log(data);
            const formData = new FormData();
            formData.append("productId", data?.activityId);
            formData.append("quantity", data?.quantity);
            formData.append("vendorId", data?.vendorId);
            formData.append("totalAmount", data?.totalAmount);
            formData.append("netAmount", data?.netAmount);
            formData.append("vatAmount", data?.vatAmount);
            formData.append("govtChargeAmount", data?.govtChargeAmount);
            for (let i = 0; i < pdfFiles?.length; i++) {
                formData.append("pdfFiles", pdfFiles[i]);
            }
            const response = await axios.post(
                `/attractions/inventory/purchase/add`,
                formData,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            toast.success("Inventory purchase added.");
            setIsLoading(false);
            setIsInventoryModal(false);
        } catch (err) {
            console.log(err);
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
                className="bg-[#fff] w-full max-h-[90vh] max-w-[900px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">
                        Create Inventory Purchase
                    </h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsInventoryModal(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form action="" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-3 items-end gap-5">
                            <div className="">
                                <label htmlFor="">Select Vendor</label>
                                <SelectDropdown
                                    data={vendors || []}
                                    valueName={"_id"}
                                    displayName={"name"}
                                    placeholder={"Select Vendor"}
                                    selectedData={data?.vendorId}
                                    setSelectedData={(val) => {
                                        setData((prev) => {
                                            return {
                                                ...prev,
                                                ["vendorId"]: val,
                                            };
                                        });
                                    }}
                                />
                            </div>{" "}
                            <div className="">
                                <label htmlFor="">Qunatity</label>
                                <input
                                    type="number"
                                    value={data.quantity || ""}
                                    name="quantity"
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    required
                                />
                            </div>
                            <div className="">
                                <label htmlFor="">Net Amount</label>
                                <input
                                    type="number"
                                    value={data.netAmount || ""}
                                    name="netAmount"
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    required
                                />
                            </div>
                            <div className="">
                                <label htmlFor="">Vat Amount</label>
                                <input
                                    type="number"
                                    value={data.vatAmount || ""}
                                    name="vatAmount"
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    required
                                />
                            </div>
                            <div className="">
                                <label htmlFor="">Govt Charge Amount</label>
                                <input
                                    type="number"
                                    value={data.govtChargeAmount || ""}
                                    name="govtChargeAmount"
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    required
                                />
                            </div>{" "}
                            <div className="">
                                <label htmlFor="">Total Amount</label>
                                <input
                                    type="number"
                                    value={data.totalAmount || ""}
                                    name="totalAmount"
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    required
                                />
                            </div>
                            <div className="">
                                <label htmlFor="">Upload </label>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    multiple
                                    onChange={handlePdfChange}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-10 pt-5">
                            {fileUrls.map((url, index) => (
                                <div
                                    key={index}
                                    className="relative flex justify-center items-center group"
                                >
                                    <embed
                                        src={url}
                                        type="application/pdf"
                                        width="200"
                                        height="200"
                                        className="object-contain"
                                    />
                                    <button
                                        onClick={() => handleDelete(index)}
                                        className="absolute flex items-center justify-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 text-white p-3 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <MdDelete />
                                    </button>
                                </div>
                            ))}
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
                                onClick={() => setIsInventoryModal(false)}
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
