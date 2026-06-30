import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "../../axios";
import { MdClose } from "react-icons/md";
import { PageLoader } from "../../components";

const PurshaseEntriesListModal = ({
    productId,
    productType,
    itemId,
    amendmentId,
    setIsPurchaseEntriesModalOpen,
}) => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);

    useEffect(() => {
        const fetchEntries = async () => {
            try {
                setLoading(true);
                const res = await axios.post(
                    `/quotations/costing/purchase/all`,
                    {
                        productId,
                        productType,
                        itemId,
                        amendmentId,
                    },
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
                setEntries(res.data.result || []);
            } catch (err) {
                console.error("Failed to fetch purchase entries", err);
            } finally {
                setLoading(false);
            }
        };

        fetchEntries();
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20">
            <div className="bg-white w-full max-h-[90vh] max-w-[1300px] shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto">
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Purchase Entries</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsPurchaseEntriesModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>

                {loading ? (
                    <PageLoader />
                ) : (
                    <div className="p-4">
                        {entries.length === 0 ? (
                            <p className="text-gray-500">No entries found.</p>
                        ) : (
                            <div className="space-y-6">
                                {entries.map((order) => (
                                    <div
                                        key={order.orderId}
                                        className="border rounded-lg p-4 bg-gray-50"
                                    >
                                        {/* Order ID */}
                                        <div className="mb-2">
                                            <span className="font-semibold text-gray-700">
                                                Order ID:{" "}
                                            </span>
                                            <span
                                                onClick={() =>
                                                    window.open(
                                                        `/quotation/orders/${
                                                            productType ===
                                                            "hotel"
                                                                ? "hotel"
                                                                : "excursion"
                                                        }/${order.orderId}`,
                                                        "_blank"
                                                    )
                                                }
                                                className="text-gray-900 hover:bg-gray-100 cursor-pointer"
                                            >
                                                {order.orderId}
                                            </span>
                                        </div>

                                        {/* Purchases */}
                                        {order.purchases.length === 0 ? (
                                            <p className="text-gray-500 italic">
                                                No purchases found.
                                            </p>
                                        ) : (
                                            <ul className="divide-y rounded-md overflow-hidden border">
                                                {order.purchases.map(
                                                    (purchase, index) => (
                                                        <li
                                                            key={index}
                                                            className="py-2 px-3 hover:bg-gray-100 cursor-pointer"
                                                            onClick={() =>
                                                                window.open(
                                                                    `/inventory/purchase/single/${purchase._id}`,
                                                                    "_blank"
                                                                )
                                                            }
                                                        >
                                                            <span className="font-medium">
                                                                {
                                                                    purchase.referenceNo
                                                                }
                                                            </span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PurshaseEntriesListModal;
