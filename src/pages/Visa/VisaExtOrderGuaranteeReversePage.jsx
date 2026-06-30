import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { BtnLoader, PageLoader, Pagination } from "../../components/index.js";
import { B2bHotelReservationSingleRow } from "../../features/Hotels/index.js";
import axios from "../../axios.js";
import { BiEditAlt, BiFilter } from "react-icons/bi";
import { FiDownload } from "react-icons/fi";
import UploadExistingVisaModal from "./uploadExtVisaModal.jsx";
import VisaExtOrderSingleRow from "./visaExtOrderSinglePage.jsx";
import GuaranteeReverseSingleOrder from "./GuaranteeReverseSingleOrder.jsx";
import { MdDelete } from "react-icons/md";
import hasPermission from "../../utils/hasPermission.js";
import { IoClose } from "react-icons/io5";
import {
    ReviewEditableOrders,
    SelectedOrderList,
} from "./ReviewGuaranteeOrders.jsx";

function VisaExtOrderGuaranteeReversePage() {
    const [isLoading, setIsLoading] = useState(true);
    const [isConfirmLoading, setIsConfirmLoading] = useState(false);
    const [visaOrders, setVisaOrders] = useState([]);
    const [isUploadTicketModalOpen, setIsUploadTicketModalOpen] =
        useState(false);

    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalVisaOrders: 0,
        search: "",
        // referenceNo: "",
        // agent: "",
        // vendor: "",
        // status: "",
        // extOrderId: "",
    });
    const [reload, setReload] = useState(false);
    const [selectedOrders, setSelectedOrders] = useState([]);
    const [reviewMode, setReviewMode] = useState(false);

    const { jwtToken } = useSelector((state) => state.admin);

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const clearFilters = () => {
        setFilters((prev) => {
            return {
                ...prev,
                skip: 0,
                limit: 10,
                search: "",
            };
        });
        fetchVisaOrders({
            skip: 0,
            limit: 10,
            search: "",
        });
    };

    const fetchVisaOrders = async ({ ...filters }) => {
        try {
            console.log("fetching orders...");
            setIsLoading(true);
            const response = await axios.get(
                `/visa/external/unreversed/orders?skip=${filters.skip}&limit=${filters.limit}&search=${filters.search}&type=guarantee`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setVisaOrders(response?.data?.orders || []);
            setFilters((prev) => {
                return {
                    ...prev,
                    totalVisaOrders: response?.data?.totalOrders,
                };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchVisaOrders({ ...filters });
    }, [filters.skip, reload]);

    const removeOrder = (orderId) => {
        setSelectedOrders((prev) => prev.filter((o) => o._id !== orderId));
    };

    const handleConfirm = async () => {
        try {
            setIsConfirmLoading(true);
            await axios.post(
                `/visa/external/reverse/orders?type=guarantee`,
                { selectedOrders },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            navigate("/visa/external-orders/guarantee-reversed");
            setIsConfirmLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Reverse External Visa Orders Guarantee
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/visa" className="text-textColor">
                        Visa
                    </Link>
                    <span>{">"} </span>
                    <span>Orders</span>
                    <span>Unreversed</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">
                            {!reviewMode
                                ? "All External Visa Unreversed Guarantee Orders"
                                : "Review Selected Orders"}
                        </h1>
                    </div>
                    {!reviewMode ? (
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (filters.skip !== 0) {
                                    setFilters({ ...filters, skip: 0 });
                                } else {
                                    fetchVisaOrders({ ...filters });
                                }
                            }}
                            className="grid grid-cols-3 items-end gap-4 border-b border-dashed p-4"
                        >
                            <div className="">
                                <label htmlFor="">Search Ref No/Order ID</label>
                                <input
                                    type="text"
                                    placeholder="Search ..."
                                    name="search"
                                    value={filters.search || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <button className="flex items-center justify-center gap-[10px]">
                                <BiFilter /> Filter
                            </button>
                            <button
                                className="bg-slate-200 text-textColor"
                                onClick={clearFilters}
                                type="button"
                            >
                                Clear
                            </button>
                        </form>
                    ) : (
                        <></>
                    )}

                    <div className="flex gap-4 px-4">
                        {!reviewMode ? (
                            <>
                                {" "}
                                <div className="flex-[2]">
                                    {" "}
                                    {isLoading ? (
                                        <PageLoader />
                                    ) : !visaOrders ||
                                      visaOrders?.length < 1 ? (
                                        <div className="p-6 flex flex-col items-center">
                                            <span className="text-sm text-grayColor block mt-[6px]">
                                                Oops.. No Orders Found
                                            </span>
                                        </div>
                                    ) : (
                                        <div>
                                            <div className="overflow-x-auto">
                                                <table className="w-full">
                                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                                        <tr>
                                                            <th className="font-[500] p-3">
                                                                Select
                                                            </th>
                                                            <th className="font-[500] p-3">
                                                                Ref. No.
                                                            </th>
                                                            {/* <th className="font-[500] p-3">
                                                Type
                                            </th> */}
                                                            <th className="font-[500] p-3">
                                                                Ext Order ID
                                                            </th>
                                                            {/* <th className="font-[500] p-3">
                                                Reseller
                                            </th>
                                            <th className="font-[500] p-3">
                                                Vendor
                                            </th>
                                            <th className="font-[500] p-3">
                                                Status
                                            </th> */}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-sm">
                                                        {visaOrders?.map(
                                                            (order, index) => {
                                                                return (
                                                                    <GuaranteeReverseSingleOrder
                                                                        key={
                                                                            index
                                                                        }
                                                                        order={
                                                                            order
                                                                        }
                                                                        isSelected={selectedOrders.some(
                                                                            (
                                                                                o
                                                                            ) =>
                                                                                o._id ===
                                                                                order._id
                                                                        )}
                                                                        toggleSelect={() => {
                                                                            setSelectedOrders(
                                                                                (
                                                                                    prev
                                                                                ) => {
                                                                                    const exists =
                                                                                        prev.some(
                                                                                            (
                                                                                                o
                                                                                            ) =>
                                                                                                o._id ===
                                                                                                order._id
                                                                                        );
                                                                                    if (
                                                                                        exists
                                                                                    )
                                                                                        return prev.filter(
                                                                                            (
                                                                                                o
                                                                                            ) =>
                                                                                                o._id !==
                                                                                                order._id
                                                                                        );
                                                                                    return [
                                                                                        ...prev,
                                                                                        order,
                                                                                    ];
                                                                                }
                                                                            );
                                                                        }}
                                                                    />
                                                                );
                                                            }
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>

                                            <div className="p-4">
                                                <Pagination
                                                    limit={filters?.limit}
                                                    skip={filters?.skip}
                                                    total={
                                                        filters?.totalVisaOrders
                                                    }
                                                    incOrDecSkip={(number) =>
                                                        setFilters((prev) => {
                                                            return {
                                                                ...prev,
                                                                skip:
                                                                    prev.skip +
                                                                    number,
                                                            };
                                                        })
                                                    }
                                                    updateSkip={(skip) =>
                                                        setFilters((prev) => {
                                                            return {
                                                                ...prev,
                                                                skip,
                                                            };
                                                        })
                                                    }
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <SelectedOrderList
                                    selectedOrders={selectedOrders}
                                    removeOrder={removeOrder}
                                    proceed={() => setReviewMode(true)}
                                />
                            </>
                        ) : (
                            <ReviewEditableOrders
                                selectedOrders={selectedOrders}
                                setSelectedOrders={setSelectedOrders}
                                setReviewMode={setReviewMode}
                                handleConfirm={handleConfirm}
                                isConfirmLoading={isConfirmLoading}
                            />
                        )}
                    </div>
                </div>
            </div>

            {isUploadTicketModalOpen && (
                <UploadExistingVisaModal
                    setIsUploadTicketModalOpen={setIsUploadTicketModalOpen}
                    setReload={setReload}
                />
            )}
        </div>
    );
}

export default VisaExtOrderGuaranteeReversePage;
