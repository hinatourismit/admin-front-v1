import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { AiOutlineCloudDownload } from "react-icons/ai";
import moment from "moment";

import { PageLoader } from "../../components";
import axios from "../../axios";
import { config } from "../../constants";
import SingleAccountsDetailsTable from "../../features/Accounts/componenets/SingleAccountsDetailsTable";

export default function SingleAccountSalesCancellationPage() {
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [data, setData] = useState({});
    const [SalesCancellation, setSalesCancellation] = useState({});
  
    const { id } = useParams();
    const { jwtToken } = useSelector((state) => state.admin);

    const fetchSalesCancellation = async () => {
        try {
            setIsPageLoading(true);

            const response = await axios.get(
                `/account/sales-cancellation/single/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setData(response.data);
            setSalesCancellation(response?.data?.supportingData);
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    // const fetchAdditionalData = async () => {
    //     try {
    //         if (
    //             SalesCancellation?.productType === "attraction" ||
    //             SalesCancellation?.productType === "attraction-transfer"
    //         ) {
    //             const response = await axios.get(
    //                 `/attractions/inventory/cancellation/single/Sales/${id}`,
    //                 {
    //                     headers: { authorization: `Bearer ${jwtToken}` },
    //                 }
    //             );

    //             setSupportingData(response.data.supportingDoc);
    //         }
    //     } catch (err) {
    //         console.log(err);
    //     }
    // };

    useEffect(() => {
        fetchSalesCancellation();
    }, []);

    // useEffect(() => {
    //     if (SalesCancellation?.productType) {
    //         fetchAdditionalData();
    //     }
    // }, [SalesCancellation?.productType]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Single Sales Cancellation Details
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Home{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/Sales/cancellation"
                        className="text-textColor"
                    >
                        Sales Cancellation{" "}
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
                                                SalesCancellation?.activity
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
                                                    {data?.referenceNo}
                                                </h1>{" "}
                                                <span className="block text-sm text-grayColor mt-1">
                                                    {moment(
                                                        data?.createdAt
                                                    ).format(
                                                        "MMM D, YYYY HH:mm"
                                                    )}
                                                </span>{" "}
                                            </div>
                                            <span className="block mt-2 font-[500] text-sm">
                                                <span className="block text-sm text-grayColor mt-1">
                                                    agent
                                                </span>{" "}
                                                <Link
                                                    to={`/b2b/${data?.agent?._id}/details`}
                                                    className="underline text-blue-500"
                                                >
                                                    {data?.agent?.name}
                                                </Link>{" "}
                                                - ({data?.agent?.agentCode})
                                            </span>{" "}
                                            <span className="block font-[500]  text-sm">
                                                <span className="block text-sm text-grayColor mt-1">
                                                    Product
                                                </span>{" "}
                                                {data?.activity?.name}
                                                <p>
                                                    ({data?.attraction?.title})
                                                </p>
                                            </span>{" "}
                                            <span className="block font-[500] mt-1 text-sm">
                                                <span className="block text-sm text-grayColor mt-1">
                                                    Admin
                                                </span>{" "}
                                                {data?.admin?.name}
                                                <p>({data?.admin?.email})</p>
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
                                            {data?.quantity}
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Net Amount
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {data?.netAmount?.toFixed(2)} AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Vat Amount
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {data?.vatAmount?.toFixed(2)} AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Govt Charge
                                        </span>
                                        <span className="font-[600] text-lg text-yellow-600">
                                            {data?.govtChargeAmount?.toFixed(2)}{" "}
                                            AED
                                        </span>
                                    </div>{" "}
                                    <div className="text-center">
                                        <span className="block text-[12px] text-grayColor font-medium">
                                            Total Amount
                                        </span>
                                        <span className="font-[600] text-lg text-green-600">
                                            {data?.totalAmount?.toFixed(2)} AED
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-10">
                                <SingleAccountsDetailsTable
                                    order={SalesCancellation}
                                    setOrder={setSalesCancellation}
                                    productType={data?.productType}
                                    page={"sales-cancellation"}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
