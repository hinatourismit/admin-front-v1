import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { AiOutlineCloudDownload } from "react-icons/ai";
import moment from "moment";

import { BtnLoader, PageLoader } from "../../components";
import axios from "../../axios";
import { config } from "../../constants";
import SingleAccountsDetailsTable from "../../features/Accounts/componenets/SingleAccountsDetailsTable";
import { RiCloseCircleFill } from "react-icons/ri";
import { TiTick } from "react-icons/ti";

export default function SingleAccountInventoryPage() {
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [inventoryPurchase, setInventoryPurchase] = useState({});
    const [inventoryUploads, setInventoryUploads] = useState([]);
    const [selectedSection, setSelectedSection] = useState("payments");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const cancellation = false;

    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchinventoryPurchase = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/account/inventory/single/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setInventoryPurchase(response?.data);
            setInventoryUploads(response?.data?.supportingData);
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchinventoryPurchase();
    }, []);

    const handleDownload = ({ url }) => {
        // const link = document.createElement("a");
        // link.href = config.SERVER_URL + url;
        // link.download = url.split("/").pop();
        // document.body.appendChild(link);
        // link.click();
        // document.body.removeChild(link);
        const fullUrl = config.SERVER_URL + url;
        // Open the URL in a new tab
        window.open(fullUrl, "_blank");
    };

    const handleApprove = async (status) => {
        try {
            setError("");
            setIsLoading(true);

            if (cancellation) {
                const response = await axios.patch(
                    `/account/purchase-cancellation/status/${inventoryPurchase._id}`,
                    { status },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else {
                const response = await axios.patch(
                    `/account/inventory/status/${inventoryPurchase._id}`,
                    { status },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            }

            setInventoryPurchase((prev) => ({
                ...prev,
                status: status,
            }));

            setIsLoading(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            console.log(err);
            setIsLoading(false);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Single Inventory Purchase Details
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/inventory/purchase" className="text-textColor">
                        Inventory Purchase{" "}
                    </Link>
                </div>
            </div>

            {isPageLoading ? (
                <PageLoader />
            ) : (
                <div>
                    <div className="p-6">
                        <div className="bg-white p-4 shadow-sm rounded">
                            <div className="flex items-start justify-between gap-[20px]">
                                <div className="flex gap-[20px]">
                                    <div className="w-[200px] h-[120px] rounded overflow-hidden bg-gray-200">
                                        <img
                                            src={
                                                config.SERVER_URL +
                                                inventoryPurchase?.activity
                                                    ?.images[0]
                                            }
                                            alt=""
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="grid grid-cols-2 items-end ">
                                            <div>
                                                <h1 className="font-[600] text-lg">
                                                    {
                                                        inventoryPurchase?.referenceNo
                                                    }
                                                </h1>{" "}
                                                <span className="block text-sm text-grayColor mt-1">
                                                    {moment(
                                                        inventoryPurchase?.createdAt
                                                    ).format(
                                                        "MMM D, YYYY HH:mm"
                                                    )}
                                                </span>{" "}
                                            </div>
                                            <span className="block mt-2 font-[500] text-sm">
                                                <span className="block text-sm text-grayColor mt-1">
                                                    Vendor
                                                </span>{" "}
                                                <Link
                                                    to={`/vendor/${inventoryPurchase?.vendor?._id}/details`}
                                                    className="underline text-blue-500"
                                                >
                                                    {
                                                        inventoryPurchase
                                                            ?.vendor?.name
                                                    }
                                                </Link>{" "}
                                                - (
                                                {
                                                    inventoryPurchase?.vendor
                                                        ?.vendorCode
                                                }
                                                )
                                            </span>{" "}
                                            <span className="block font-[500]  text-sm">
                                                <span className="block text-sm text-grayColor mt-1">
                                                    Product
                                                </span>{" "}
                                                {
                                                    inventoryPurchase?.activity
                                                        ?.name
                                                }{" "}
                                                (
                                                {
                                                    inventoryPurchase
                                                        ?.attraction?.title
                                                }
                                                )
                                            </span>{" "}
                                            <span className="block font-[500] mt-1 text-sm">
                                                <span className="block text-sm text-grayColor mt-1">
                                                    Admin
                                                </span>{" "}
                                                {inventoryPurchase?.admin?.name}{" "}
                                                (
                                                {
                                                    inventoryPurchase?.admin
                                                        ?.email
                                                }
                                                )
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-[25px]">
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Quantity
                                        </span>
                                        <span className="font-[600] text-lg text-blue-600">
                                            {inventoryPurchase?.quantity}
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Net Amount
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {inventoryPurchase?.netAmount?.toFixed(
                                                2
                                            )}{" "}
                                            AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Vat Amount
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {inventoryPurchase?.vatAmount?.toFixed(
                                                2
                                            )}{" "}
                                            AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Govt Charge
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {inventoryPurchase?.govtChargeAmount?.toFixed(
                                                2
                                            )}{" "}
                                            AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Total Amount
                                        </span>
                                        <span className="font-[600] text-lg text-green-600">
                                            {inventoryPurchase?.totalAmount?.toFixed(
                                                2
                                            )}{" "}
                                            AED
                                        </span>
                                    </div>
                                </div>
                                <div className="">
                                    {" "}
                                    <Link
                                        to="attraction"
                                        className="flex items-center gap-[10px] text-sm py-[6px] px-4 cursor-pointer hover:bg-[#f3f6f9]"
                                    >
                                        <button
                                            className="bg-red-500 text-white px-[15px]"
                                            type="button"
                                            // onClick={() => setIsModalOpen(false)}
                                        >
                                            Cancel
                                        </button>
                                    </Link>
                                    <div className="px-4 mt-1">
                                        {inventoryPurchase.status ===
                                        "initated" ? (
                                            <div className="flex gap-2 ">
                                                {isLoading ? (
                                                    <BtnLoader />
                                                ) : (
                                                    <>
                                                        {" "}
                                                        <button
                                                            className="h-[32px] min-w-[32px] px-[10px]"
                                                            onClick={() => {
                                                                handleApprove(
                                                                    "approved"
                                                                );
                                                            }}
                                                        >
                                                            <TiTick />
                                                        </button>
                                                        <button
                                                            className="h-[32px] min-w-[32px] bg-red-500 px-[10px]"
                                                            onClick={() => {
                                                                handleApprove(
                                                                    "cancelled"
                                                                );
                                                            }}
                                                        >
                                                            <RiCloseCircleFill />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        ) : (
                                            <span
                                                className={` py-[6px] px-[6px] text-sm font-medium rounded 
                                                    ${
                                                        inventoryPurchase.status ===
                                                        "approved"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {inventoryPurchase.status}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5">
                                <div className="bg-[#f3f6f9] p-2 text-center text-grayColor text-[16px]">
                                    Uploaded Invoice
                                </div>{" "}
                                <div className="grid grid-cols-3 gap-10 pt-5">
                                    {inventoryPurchase?.invoicePdfs?.map(
                                        (url, index) => (
                                            <div
                                                key={index}
                                                className="relative flex justify-center items-center group"
                                            >
                                                <embed
                                                    src={
                                                        config.SERVER_URL + url
                                                    }
                                                    type="application/pdf"
                                                    width="200"
                                                    height="200"
                                                    className="object-contain"
                                                />
                                                <button
                                                    onClick={() =>
                                                        handleDownload({ url })
                                                    }
                                                    className="absolute flex items-center justify-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white p-3 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <AiOutlineCloudDownload />
                                                </button>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            <div className="mt-10">
                                <SingleAccountsDetailsTable
                                    order={inventoryUploads}
                                    setOrder={setInventoryUploads}
                                    productType={inventoryPurchase.productType}
                                    page={"purchase"}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
