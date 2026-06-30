import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import { PageLoader, Pagination } from "../../components";
import axios from "../../axios";
import { formatDate } from "../../utils";
import { SingleV2VoucherTourRow } from "../../features/Voucher";
import SingleV2VoucherPurchaseRow from "../../features/Voucher/components/SingleV2VoucherPurchaseRow";

export default function VoucherPurchasePage() {
    const [isLoading, setIsLoading] = useState(true);
    const [quotations, setQuotations] = useState([]);
    const [filters, setFilters] = useState({
        dateFrom: "",
        dateTo: "",
        quotationNumber: "",
        skip: 0,
        limit: 10,
        totalQuotations: 0,
    });

    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();
    const [voucher, setVoucher] = useState({});

    const handleFilterChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };
    const { id } = useParams();

    const fetchVoucher = async () => {
        try {
            setIsLoading(true);

            const response = await axios.get(
                `/v2/vouchers/single/${id}/tours`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setVoucher(response?.data);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    const clearFilters = () => {
        setFilters((prev) => {
            return {
                ...prev,
                dateFrom: "",
                dateTo: "",
                quotationNumber: "",
                skip: 0,
                limit: 10,
                totalQuotations: 0,
            };
        });
        fetchConfirmedQuotations({
            dateFrom: "",
            dateTo: "",
            quotationNumber: "",
            skip: 0,
            limit: 10,
            totalQuotations: 0,
        });
    };

    useEffect(() => {
        fetchVoucher({ ...filters });
    }, [filters.skip]);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Voucher Purchase
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Voucher Purchase</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Voucher Purchase</h1>
                    </div>

                    <div>
                        <div className="m-8">
                            <h2 className="font-medium text-lg mb-2">Tours</h2>
                            <table className="w-full">
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    <tr>
                                        <th className="font-[500] p-3">#</th>
                                        <th className="font-[500] p-3">
                                            Tour Name
                                        </th>
                                        <th className="font-[500] p-3">
                                            Tour Type
                                        </th>
                                        <th className="font-[500] p-3">Date</th>
                                        <th className="font-[500] p-3">
                                            Pickup From
                                        </th>
                                        <th className="font-[500] p-3">
                                            Pickup Time From
                                        </th>
                                        <th className="font-[500] p-3">
                                            Pickup Time To
                                        </th>
                                        <th className="font-[500] p-3">
                                            Return Time
                                        </th>
                                        <th className="font-[500] p-3">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-[14px]">
                                    {voucher?.voucherAmendment?.tours?.map(
                                        (tour, index) => {
                                            return (
                                                <SingleV2VoucherPurchaseRow
                                                    key={index}
                                                    tour={tour}
                                                    index={index}
                                                    voucherAmendId={
                                                        voucher
                                                            ?.voucherAmendment
                                                            ?._id
                                                    }
                                                />
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
