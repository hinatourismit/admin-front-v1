import React, { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { PageLoader } from "../../../components";
import axios from "../../../axios";
import { useSelector } from "react-redux";

const PurshaseEntriesListModal = ({
    orderId,
    activityId,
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
                const res = await axios.get(
                    `/attractions/inventory/purchase/${orderId}/${activityId}`,
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );
                setEntries(res.data.inventory_purchases || []);
            } catch (err) {
                console.error("Failed to fetch purchase entries", err);
            } finally {
                setLoading(false);
            }
        };

        fetchEntries();
    }, [activityId, orderId]);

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
                            <p className="text-gray-500">
                                No purchase entries found.
                            </p>
                        ) : (
                            <ul className="divide-y">
                                {entries.map((entry) => (
                                    <li
                                        key={entry._id}
                                        className="py-3 px-2 hover:bg-gray-100 cursor-pointer"
                                        onClick={() =>
                                            navigate(
                                                `/inventory/purchase/single/${entry._id}`
                                            )
                                        }
                                    >
                                        <span className="font-medium">
                                            {entry.referenceNo}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PurshaseEntriesListModal;
