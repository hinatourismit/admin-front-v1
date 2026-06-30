import React, { useEffect, useRef, useState } from "react";
import { MdClose, MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";

import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader, PageLoader, SelectDropdown } from "../../../components";
import axios from "../../../axios";
import { formatDate } from "../../../utils";
import useDynamicDetailsUpdater from "../../../hooks/useDynamicAmountUpdater";
import useDynamicArrayDelete from "../../../hooks/useDynamicArrayDelete";
import { toast } from "../../../utils/toast";

const calculateVatAmount = (totalAmount, govtChargeAmount, vatPercentage) => {
    return ((totalAmount - govtChargeAmount) * vatPercentage) / 100;
};

export default function AddInventoryPurchaseOrderModal({
    setIsBookingConfirmationModalOpen,
    setOrderData,
    orderId,
    activityId,
    activity,
    type,
    productType,
    itemType,
}) {
    const [initialData, setInitialData] = useState([]);
    const [data, setData] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [pdfFiles, setPdfFiles] = useState([]);
    const [fileUrls, setFileUrls] = useState([]);
    const [vendorCosting, setVendorCosting] = useState([]);
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () =>
        setIsBookingConfirmationModalOpen(false)
    );
    const { jwtToken } = useSelector((state) => state.admin);

    const addRow = (e) => {
        try {
            e.preventDefault();
            setData((prev) => [
                ...prev,
                {
                    ...prev[0],
                },
            ]);
        } catch (e) {
            console.log(e);
        }
    };

    const deletePaxItem = useDynamicArrayDelete(data, setData);

    const deleteRow = (e, outerIndex, innerIndex) => {
        try {
            e.preventDefault();

            deletePaxItem(
                outerIndex,
                innerIndex !== undefined ? innerIndex : null
            );
        } catch (e) {
            console.log(e);
        }
    };

    const deleteNewRow = (e, outerIndex, innerIndex, nestedKey) => {
        e.preventDefault();

        deletePaxItem(
            outerIndex,
            innerIndex !== undefined ? innerIndex : null,
            nestedKey
        );
    };

    const updateField = useDynamicDetailsUpdater(data, setData, initialData);

    const handleChange = (e, type = "pax", outerIndex, innerIndex) => {
        try {
            setError("");
            if (type === "pax") {
                const nestedKey = "paxDetails";
                updateField(e, outerIndex, innerIndex, nestedKey);
            } else {
                const nestedKey = "transferDetails";
                updateField(e, outerIndex, innerIndex, nestedKey);
            }
        } catch (error) {
            const errorMessage =
                error instanceof Error
                    ? error.message // Get the error message as a string
                    : typeof error === "string" // If the error is already a string
                    ? error
                    : "Quantity must not exceed the initial quantity"; // Default message

            setError(errorMessage);
        }
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");
            const formData = new FormData();
            formData.append("dataLength", data.length);
            formData.append(`orderId`, orderId);
            formData.append(`activityId`, activityId);
            formData.append(`purchaseData`, JSON.stringify(data));
            for (let i = 0; i < data.length; i++) {
                const currentData = data[i];

                if (currentData.pdfFiles) {
                    for (let j = 0; j < currentData.pdfFiles.length; j++) {
                        formData.append(
                            `data[${i}].pdfFiles[]`,
                            currentData.pdfFiles[j]
                        );
                    }
                }

                formData.append(
                    `data[${i}].totalAmount`,
                    currentData.totalAmount
                );
                formData.append(`data[${i}].netAmount`, currentData.netAmount);
                formData.append(`data[${i}].vatAmount`, currentData.vatAmount);
                formData.append(
                    `data[${i}].govtChargeAmount`,
                    currentData.govtChargeAmount
                );
                formData.append(`data[${i}].quantity`, currentData.quantity);
                formData.append(`data[${i}].vendorId`, currentData.vendorId);
            }

            // Make the POST request
            const response = await axios.post(
                "/attractions/inventory/purchase/multiple/add",
                formData,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            toast.success("Purchase Order created successfully!");
            setIsLoading(false);
            setIsBookingConfirmationModalOpen(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    const fetchList = async () => {
        try {
            setIsPageLoading(true);
            const response = await axios.get(
                `/attractions/costing/vendor/cost/${activityId}?type=${type}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setVendorCosting(response?.data?.vendorCosting);

            const initialData = [
                {
                    pdfFiles: [],
                    fileUrls: [],
                    bookingType: activity.bookingType,
                    transferType: type === "booking" ? "without" : type,
                    productType,
                    itemType,
                    netAmount: 0,
                    vatAmount: 0,
                    govtChargeAmount: 0,
                    quantity: 0,
                    totalAmount: 0,
                    paxDetails: [],
                    transferDetails: [],
                },
            ];

            if (type === "booking") {
                if (activity.adultsCount > 0) {
                    initialData[0].paxDetails.push({
                        netAmount: 0,
                        vatAmount: 0,
                        vat: 0,
                        govtChargeAmount: 0,
                        quantity: activity.adultsCount,
                        totalAmount: 0,
                        transfer: "without",
                        paxType: "adult",
                    });
                }

                if (activity.childrenCount > 0) {
                    initialData[0].paxDetails.push({
                        totalAmount: "",
                        netAmount: "",
                        vatAmount: "",
                        vat: 0,
                        govtChargeAmount: "",
                        quantity: activity.childrenCount,

                        transfer: "without",
                        paxType: "child",
                    });
                }

                if (activity.infantCount > 0) {
                    initialData[0].paxDetails.push({
                        totalAmount: "",
                        netAmount: "",
                        vatAmount: "",
                        vat: 0,
                        govtChargeAmount: "",
                        quantity: activity.infantCount,
                        transfer: "without",
                        paxType: "infant",
                    });
                }
            } else if (type === "shared") {
                initialData[0].transferDetails.push({
                    totalAmount: "",
                    netAmount: "",
                    vatAmount: "",
                    vat: "",
                    govtChargeAmount: "",
                    quantity:
                        Number(activity.adultsCount) +
                        Number(activity.childrenCount),
                    transfer: "shared",
                });
            } else if (type === "private") {
                for (let i = 0; i < activity.privateTransfers.length; i++) {
                    let transfer = activity.privateTransfers[i];
                    initialData[0].transferDetails.push({
                        totalAmount: "",
                        netAmount: "",
                        vatAmount: "",
                        vat: "",
                        govtChargeAmount: "",
                        quantity: transfer.count,
                        vehicleName: transfer.name,
                        vehicleTypeId: transfer.pvtTransferId,
                        transfer: "private",
                    });
                }
            }

            // Set both data and initialData
            setData(initialData);
            setInitialData(initialData);

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
            setIsPageLoading(false); // Ensure loading state is reset on error
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    const handleDelete = (e, rowIndex, fileIndex) => {
        e.preventDefault();
        setData((prevData) => {
            const updatedData = [...prevData];
            updatedData[rowIndex].pdfFiles = updatedData[
                rowIndex
            ]?.pdfFiles?.filter((_, i) => i !== fileIndex);
            updatedData[rowIndex].fileUrls = updatedData[
                rowIndex
            ].fileUrls?.filter((_, i) => i !== fileIndex);
            return updatedData;
        });
    };

    const handlePdfChange = (rowIndex, event) => {
        const newFiles = Array.from(event.target.files);
        const newUrls = newFiles.map((file) => URL.createObjectURL(file));

        setData((prevData) => {
            const updatedData = [...prevData];
            updatedData[rowIndex].pdfFiles = [
                ...updatedData[rowIndex].pdfFiles,
                ...newFiles,
            ];
            updatedData[rowIndex].fileUrls = [
                ...updatedData[rowIndex].fileUrls,
                ...newUrls,
            ];
            return updatedData;
        });
    };

    const changeCostingAmount = (ind) => {
        try {
            setData((prev) => {
                return prev.map((item, index) => {
                    if (index === ind) {
                        const selectedVendor = vendorCosting.find(
                            (vendor) => vendor?.vendorId === item?.vendorId
                        );

                        // Update the details array if it exists
                        if (type === "booking") {
                            const updatedDetails = item?.paxDetails?.map(
                                (detail) => {
                                    // Default values
                                    let netAmount = 0;
                                    let totalAmount = 0;
                                    let vatAmount = 0;
                                    let vat = 0;
                                    let govtChargeAmount = 0;
                                    let quantity = 0;

                                    // Booking logic based on paxType
                                    if (detail.paxType === "adult") {
                                        netAmount = Number(
                                            selectedVendor?.adultNetAmount
                                        );
                                        vat = Number(
                                            selectedVendor?.adultVatAmount
                                        );
                                        govtChargeAmount = Number(
                                            selectedVendor?.adultGovtChargeAmount
                                        );

                                        vatAmount = calculateVatAmount(
                                            netAmount,
                                            govtChargeAmount,
                                            vat
                                        );
                                        totalAmount =
                                            netAmount +
                                            vatAmount +
                                            govtChargeAmount;
                                        quantity = Number(detail.quantity);
                                    } else if (detail.paxType === "child") {
                                        netAmount = Number(
                                            selectedVendor?.childNetAmount
                                        );
                                        vat = Number(
                                            selectedVendor?.childVatAmount
                                        );
                                        govtChargeAmount = Number(
                                            selectedVendor?.childGovtChargeAmount
                                        );

                                        vatAmount = calculateVatAmount(
                                            netAmount,
                                            govtChargeAmount,
                                            vat
                                        );
                                        totalAmount =
                                            netAmount +
                                            vatAmount +
                                            govtChargeAmount;
                                        quantity = detail.quantity;
                                    } else if (detail.paxType === "infant") {
                                        netAmount = Number(
                                            selectedVendor?.infantNetAmount
                                        );
                                        vat = Number(
                                            selectedVendor?.infantVatAmount
                                        );
                                        govtChargeAmount = Number(
                                            selectedVendor?.infantGovtChargeAmount
                                        );

                                        vatAmount = calculateVatAmount(
                                            netAmount,
                                            govtChargeAmount,
                                            vat
                                        );

                                        totalAmount =
                                            netAmount +
                                            vatAmount +
                                            govtChargeAmount;
                                        quantity = detail.quantity;
                                    }

                                    return {
                                        ...detail,
                                        quantity,
                                        netAmount:
                                            Number(netAmount) *
                                            Number(quantity),
                                        vatAmount: vatAmount * quantity,
                                        vat,
                                        govtChargeAmount:
                                            govtChargeAmount * quantity,
                                        totalAmount: totalAmount * quantity,
                                    };
                                }
                            );

                            return { ...item, paxDetails: updatedDetails };
                        } else if (type === "shared") {
                            const updatedDetails = item.transferDetails.map(
                                (detail) => {
                                    // Default values
                                    let netAmount = 0;
                                    let totalAmount = 0;
                                    let vatAmount = 0;
                                    let vat = 0;
                                    let govtChargeAmount = 0;
                                    let quantity = 0;

                                    netAmount = Number(
                                        selectedVendor?.netAmount
                                    );
                                    vat = Number(selectedVendor?.vatAmount);
                                    govtChargeAmount = Number(
                                        selectedVendor?.govtChargeAmount
                                    );
                                    vatAmount = calculateVatAmount(
                                        netAmount,
                                        govtChargeAmount,
                                        vat
                                    );

                                    totalAmount =
                                        netAmount +
                                        vatAmount +
                                        govtChargeAmount;

                                    quantity =
                                        type === "private"
                                            ? Number(detail.quantity)
                                            : Number(detail.adultsCount) +
                                              Number(detail.childrenCount) +
                                              Number(detail.infantCount);

                                    return {
                                        ...detail,
                                        quantity,
                                        netAmount:
                                            Number(netAmount) *
                                            Number(quantity),
                                        vatAmount: vatAmount * quantity,
                                        vat,
                                        govtChargeAmount:
                                            govtChargeAmount * quantity,
                                        totalAmount: totalAmount * quantity,
                                    };
                                }
                            );

                            return { ...item, transferDetails: updatedDetails };
                        } else if (type === "private") {
                            const updatedDetails = item.transferDetails.map(
                                (detail) => {
                                    // if (
                                    //     selectedVendor.vehicleTypeId ==
                                    //     detail?.vehicleTypeId
                                    // ) {
                                    // Default values
                                    let netAmount = 0;
                                    let totalAmount = 0;
                                    let vatAmount = 0;
                                    let vat = 0;
                                    let govtChargeAmount = 0;
                                    let quantity = 0;

                                    netAmount = Number(
                                        selectedVendor?.netAmount
                                    );
                                    vat = Number(selectedVendor?.vatAmount);
                                    govtChargeAmount = Number(
                                        selectedVendor?.govtChargeAmount
                                    );

                                    vatAmount = calculateVatAmount(
                                        netAmount,
                                        govtChargeAmount,
                                        vat
                                    );

                                    totalAmount =
                                        netAmount +
                                        vatAmount +
                                        govtChargeAmount;

                                    quantity =
                                        type === "private"
                                            ? Number(detail.quantity)
                                            : Number(detail.adultsCount) +
                                              Number(detail.childrenCount) +
                                              Number(detail.infantCount);

                                    return {
                                        ...detail,
                                        quantity,
                                        netAmount:
                                            Number(netAmount) *
                                            Number(quantity),
                                        vatAmount: vatAmount * quantity,
                                        vat,
                                        govtChargeAmount:
                                            govtChargeAmount * quantity,
                                        totalAmount: totalAmount * quantity,
                                    };
                                }
                                // }
                            );

                            return { ...item, transferDetails: updatedDetails };
                        } else {
                            return item;
                        }
                    }
                    return item;
                });
            });
        } catch (err) {
            console.log(err);
        }
    };

    const updateTotalCosting = () => {
        try {
            setData((prev) => {
                // Assuming `data` is from the state and should be updated
                return prev.map((item) => {
                    let combinedTotalAmount = 0;
                    let combinedVatAmount = 0;
                    let combinedGovtCharge = 0;
                    let combinedNetAmount = 0;

                    // Loop through the details array for each item
                    item?.paxDetails?.forEach((detail) => {
                        combinedTotalAmount += Number(detail.totalAmount || 0);
                        combinedVatAmount += Number(detail.vatAmount || 0);
                        combinedGovtCharge += Number(
                            detail.govtChargeAmount || 0
                        );
                        combinedNetAmount += Number(detail.netAmount || 0);
                    });

                    item?.transferDetails?.forEach((detail) => {
                        combinedTotalAmount += Number(detail.totalAmount || 0);
                        combinedVatAmount += Number(detail.vatAmount || 0);
                        combinedGovtCharge += Number(
                            detail.govtChargeAmount || 0
                        );
                        combinedNetAmount += Number(detail.netAmount || 0);
                    });

                    // Return the updated item with the new calculated values
                    return {
                        ...item,
                        totalAmount: combinedTotalAmount,
                        vatAmount: combinedVatAmount,
                        govtChargeAmount: combinedGovtCharge,
                        netAmount: combinedNetAmount,
                    };
                });
            });
        } catch (err) {
            console.error("Error updating total costing:", err);
        }
    };

    useEffect(() => {
        updateTotalCosting();
    }, [
        JSON.stringify(data.map((item) => item.paxDetails)),
        JSON.stringify(data.map((item) => item.transferDetails)),
    ]);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[1300px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Update Purchase Entry</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsBookingConfirmationModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                {isPageLoading ? (
                    <PageLoader />
                ) : (
                    <form action="" onSubmit={handleSubmit}>
                        <div className="p-3">
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                    <tr>
                                        <th className="p-2 border w-[35px]">
                                            <div className="flex items-center justify-center">
                                                <button
                                                    className="w-[25px] h-[25px] rounded-full bg-green-500"
                                                    onClick={(e) => addRow(e)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </th>
                                        <th className="font-[500] p-2 border">
                                            Vendor
                                        </th>{" "}
                                        <th className="font-[500] p-2 border">
                                            Upload
                                        </th>{" "}
                                        <th className="font-[500] p-2 border w-[400px]">
                                            files
                                        </th>{" "}
                                        <th className="font-[500] p-2 border">
                                            Details
                                        </th>
                                    </tr>
                                </thead>
                                {/* {type == "booking" && ( */}
                                <tbody className="text-sm">
                                    {data?.map((data, index) => (
                                        <>
                                            <tr
                                                key={index}
                                                className="border-b border-tableBorderColor"
                                            >
                                                <td className="p-2 border w-[35px] min-w-[35px]">
                                                    <div className="flex items-center justify-center">
                                                        <button
                                                            className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                            onClick={(e) => {
                                                                deleteRow(
                                                                    e,
                                                                    index
                                                                );
                                                            }}
                                                        >
                                                            -
                                                        </button>
                                                    </div>
                                                </td>
                                                {type === "private" ? (
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        <SelectDropdown
                                                            data={vendorCosting}
                                                            valueName={
                                                                "vendorId"
                                                            }
                                                            displayName={
                                                                "vendorName"
                                                            }
                                                            placeholder={
                                                                "Select Vendor"
                                                            }
                                                            bracketValue={
                                                                "label"
                                                            }
                                                            selectedData={
                                                                data?.vendorId
                                                            }
                                                            setSelectedData={(
                                                                val
                                                            ) => {
                                                                setData(
                                                                    (prev) => {
                                                                        const updated =
                                                                            [
                                                                                ...prev,
                                                                            ]; // Create a copy of the previous state array
                                                                        updated[
                                                                            index
                                                                        ] = {
                                                                            ...updated[
                                                                                index
                                                                            ], // Create a copy of the object at the specified index
                                                                            ["vendorId"]:
                                                                                val, // Update the specific property with the new value
                                                                        };
                                                                        return updated;
                                                                    }
                                                                );
                                                                changeCostingAmount(
                                                                    index
                                                                );
                                                            }}
                                                        />
                                                    </td>
                                                ) : (
                                                    <td className="border w-[140px] min-w-[140px]">
                                                        <SelectDropdown
                                                            data={
                                                                vendorCosting ||
                                                                []
                                                            }
                                                            valueName={
                                                                "vendorId"
                                                            }
                                                            displayName={
                                                                "vendorName"
                                                            }
                                                            placeholder={
                                                                "Select Vendor"
                                                            }
                                                            bracketValue={
                                                                "label"
                                                            }
                                                            selectedData={
                                                                data?.vendorId
                                                            }
                                                            setSelectedData={(
                                                                val
                                                            ) => {
                                                                setData(
                                                                    (prev) => {
                                                                        const updated =
                                                                            [
                                                                                ...prev,
                                                                            ]; // Create a copy of the previous state array
                                                                        updated[
                                                                            index
                                                                        ] = {
                                                                            ...updated[
                                                                                index
                                                                            ], // Create a copy of the object at the specified index
                                                                            ["vendorId"]:
                                                                                val, // Update the specific property with the new value
                                                                        };
                                                                        return updated;
                                                                    }
                                                                );
                                                                changeCostingAmount(
                                                                    index
                                                                );
                                                            }}
                                                        />
                                                    </td>
                                                )}{" "}
                                                <td>
                                                    <input
                                                        type="file"
                                                        accept="application/pdf"
                                                        multiple
                                                        onChange={(e) =>
                                                            handlePdfChange(
                                                                index,
                                                                e
                                                            )
                                                        }
                                                    />
                                                </td>
                                                <td className="">
                                                    <div className="grid grid-cols-2 gap-10 p-5">
                                                        {data?.fileUrls?.map(
                                                            (url, ind) => (
                                                                <div
                                                                    key={index}
                                                                    className="relative flex justify-center items-center group"
                                                                >
                                                                    <embed
                                                                        src={
                                                                            url
                                                                        }
                                                                        type="application/pdf"
                                                                        width="80"
                                                                        height="80"
                                                                        className="object-contain"
                                                                    />
                                                                    <button
                                                                        onClick={(
                                                                            e
                                                                        ) =>
                                                                            handleDelete(
                                                                                e,
                                                                                index,
                                                                                ind
                                                                            )
                                                                        }
                                                                        className="absolute flex items-center justify-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 text-white p-3 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                                                    >
                                                                        <MdDelete />
                                                                    </button>
                                                                </div>
                                                            )
                                                        )}
                                                    </div>
                                                </td>
                                                <td>
                                                    <table className="w-full">
                                                        <thead className="bg-[#f3f6f9] text-grayColor text-[12px]">
                                                            <tr className="h-[15px]">
                                                                <th className="p-2 border w-[35px]">
                                                                    Net Amount
                                                                </th>{" "}
                                                                <th className="p-2 border w-[35px]">
                                                                    Vat Amount
                                                                </th>{" "}
                                                                <th className="p-2 border w-[35px]">
                                                                    Govt Amount
                                                                </th>{" "}
                                                                <th className="p-2 border w-[35px]">
                                                                    total Amount
                                                                </th>{" "}
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-sm">
                                                            {" "}
                                                            <tr className="border-b border-tableBorderColor h-[30px]">
                                                                <td>
                                                                    {data?.netAmount?.toFixed(
                                                                        2
                                                                    )}
                                                                </td>{" "}
                                                                <td>
                                                                    {data?.vatAmount?.toFixed(
                                                                        2
                                                                    )}
                                                                </td>{" "}
                                                                <td>
                                                                    {data?.govtChargeAmount?.toFixed(
                                                                        2
                                                                    )}
                                                                </td>{" "}
                                                                <td>
                                                                    {data?.totalAmount?.toFixed(
                                                                        2
                                                                    )}
                                                                </td>{" "}
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>

                                            <tr>
                                                <td></td>
                                                <td></td>
                                                <td></td>

                                                <td colSpan={4}>
                                                    <table className="w-full">
                                                        <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                                                            <tr>
                                                                <th className="p-2 border w-[35px]">
                                                                    <div className="flex items-center justify-center">
                                                                        {/* <button
                                                                                className="w-[25px] h-[25px] rounded-full bg-green-500"
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    addNewRow(
                                                                                        e
                                                                                    )
                                                                                }
                                                                            >
                                                                                +
                                                                            </button> */}
                                                                    </div>
                                                                </th>
                                                                <th className="font-[500] p-2 border">
                                                                    Type
                                                                </th>
                                                                <th className="font-[500] p-2 border">
                                                                    Quantity
                                                                </th>{" "}
                                                                <th className="font-[500] p-2 border">
                                                                    Net Amount
                                                                </th>{" "}
                                                                <th className="font-[500] p-2 border">
                                                                    Vat %
                                                                </th>{" "}
                                                                <th className="font-[500] p-2 border">
                                                                    Vat Amount
                                                                </th>{" "}
                                                                <th className="font-[500] p-2 border">
                                                                    Govt Charge
                                                                </th>{" "}
                                                                <th className="font-[500] p-2 border">
                                                                    Total Amount
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="text-sm">
                                                            {(type === "booking"
                                                                ? data?.paxDetails
                                                                : data?.transferDetails
                                                            ).map(
                                                                (
                                                                    detail,
                                                                    ind
                                                                ) => (
                                                                    <tr
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="border-b border-tableBorderColor"
                                                                    >
                                                                        <td className="p-2 border w-[35px] min-w-[35px]">
                                                                            <div className="flex items-center justify-center">
                                                                                <button
                                                                                    className="w-[25px] h-[25px] rounded-full bg-red-500"
                                                                                    onClick={(
                                                                                        e
                                                                                    ) => {
                                                                                        deleteNewRow(
                                                                                            e,
                                                                                            index,
                                                                                            ind,
                                                                                            type ===
                                                                                                "booking"
                                                                                                ? "paxDetails"
                                                                                                : "transferDetails"
                                                                                        );
                                                                                    }}
                                                                                >
                                                                                    -
                                                                                </button>
                                                                            </div>
                                                                        </td>
                                                                        {type ===
                                                                            "booking" && (
                                                                            <td className="border w-[140px] min-w-[140px] text-center">
                                                                                {
                                                                                    detail.paxType
                                                                                }
                                                                            </td>
                                                                        )}
                                                                        {type ===
                                                                            "shared" && (
                                                                            <td className="border w-[140px] min-w-[140px] text-center">
                                                                                Shared
                                                                            </td>
                                                                        )}{" "}
                                                                        {type ===
                                                                            "private" && (
                                                                            <td className="border w-[140px] min-w-[140px] text-center">
                                                                                {
                                                                                    detail?.vehicleName
                                                                                }
                                                                            </td>
                                                                        )}
                                                                        <td className="border w-[140px] min-w-[140px]">
                                                                            {" "}
                                                                            <input
                                                                                type="number"
                                                                                value={
                                                                                    detail.quantity ||
                                                                                    ""
                                                                                }
                                                                                name="quantity"
                                                                                onChange={(
                                                                                    e
                                                                                ) => {
                                                                                    handleChange(
                                                                                        e,
                                                                                        type ===
                                                                                            "booking"
                                                                                            ? "pax"
                                                                                            : "transfer",
                                                                                        index,
                                                                                        ind
                                                                                    );
                                                                                }}
                                                                                placeholder="Enter amount"
                                                                                required
                                                                            />
                                                                        </td>{" "}
                                                                        <td className="border w-[140px] min-w-[140px]">
                                                                            {" "}
                                                                            <input
                                                                                type="number"
                                                                                value={(
                                                                                    +detail?.netAmount ||
                                                                                    0
                                                                                ).toFixed(
                                                                                    2
                                                                                )}
                                                                                name="netAmount"
                                                                                // onChange={(
                                                                                //     e
                                                                                // ) => {
                                                                                //     handleChange(
                                                                                //         e,
                                                                                //         type ===
                                                                                //             "booking"
                                                                                //             ? "pax"
                                                                                //             : "transfer",
                                                                                //         index,
                                                                                //         ind
                                                                                //     );
                                                                                // }}
                                                                                placeholder="Enter amount"
                                                                                required
                                                                            />
                                                                        </td>{" "}
                                                                        <td className="border w-[140px] min-w-[140px]">
                                                                            {" "}
                                                                            <input
                                                                                type="number"
                                                                                value={
                                                                                    detail.vat ||
                                                                                    ""
                                                                                }
                                                                                name="vat"
                                                                                onChange={(
                                                                                    e
                                                                                ) => {
                                                                                    handleChange(
                                                                                        e,
                                                                                        type ===
                                                                                            "booking"
                                                                                            ? "pax"
                                                                                            : "transfer",
                                                                                        index,
                                                                                        ind
                                                                                    );
                                                                                }}
                                                                                placeholder="Enter amount"
                                                                                required
                                                                            />
                                                                        </td>
                                                                        <td className="border w-[140px] min-w-[140px]">
                                                                            {" "}
                                                                            <input
                                                                                type="number"
                                                                                value={(
                                                                                    +detail.vatAmount ||
                                                                                    0
                                                                                ).toFixed(
                                                                                    2
                                                                                )}
                                                                                name="vatAmount"
                                                                                onChange={(
                                                                                    e
                                                                                ) => {
                                                                                    handleChange(
                                                                                        e,
                                                                                        type ===
                                                                                            "booking"
                                                                                            ? "pax"
                                                                                            : "transfer",
                                                                                        index,
                                                                                        ind
                                                                                    );
                                                                                }}
                                                                                placeholder="Enter amount"
                                                                                required
                                                                            />
                                                                        </td>{" "}
                                                                        <td className="border w-[140px] min-w-[140px]">
                                                                            {" "}
                                                                            <input
                                                                                type="number"
                                                                                value={(
                                                                                    +detail.govtChargeAmount ||
                                                                                    0
                                                                                ).toFixed(
                                                                                    2
                                                                                )}
                                                                                name="govtChargeAmount"
                                                                                onChange={(
                                                                                    e
                                                                                ) => {
                                                                                    handleChange(
                                                                                        e,
                                                                                        type ===
                                                                                            "booking"
                                                                                            ? "pax"
                                                                                            : "transfer",
                                                                                        index,
                                                                                        ind
                                                                                    );
                                                                                }}
                                                                                placeholder="Enter amount"
                                                                                required
                                                                            />
                                                                        </td>{" "}
                                                                        <td className="border w-[140px] min-w-[140px]">
                                                                            {" "}
                                                                            <input
                                                                                type="number"
                                                                                value={
                                                                                    detail.totalAmount ||
                                                                                    ""
                                                                                }
                                                                                name="totalAmount"
                                                                                onChange={(
                                                                                    e
                                                                                ) => {
                                                                                    handleChange(
                                                                                        e,
                                                                                        type ===
                                                                                            "booking"
                                                                                            ? "pax"
                                                                                            : "transfer",
                                                                                        index,
                                                                                        ind
                                                                                    );
                                                                                }}
                                                                                placeholder="Enter amount"
                                                                                required
                                                                            />
                                                                        </td>{" "}
                                                                    </tr>
                                                                )
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>
                                        </>
                                    ))}
                                </tbody>
                                {/* )}{" "} */}
                            </table>
                        </div>
                        {error && (
                            <span className="text-sm block text-red-500 m-2">
                                {error}
                            </span>
                        )}
                        <div className="p-5">
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                <button
                                    className="bg-slate-300 text-textColor px-[15px]"
                                    type="button"
                                    // onClick={() => setIsInventoryModal(false)}
                                >
                                    Cancel
                                </button>
                                <button className="w-[160px]">
                                    {isLoading ? <BtnLoader /> : "Add "}
                                </button>
                            </div>
                        </div>{" "}
                    </form>
                )}
            </div>
        </div>
    );
}
