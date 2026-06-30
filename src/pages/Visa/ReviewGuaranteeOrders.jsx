import { BiEditAlt } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import { MdDelete } from "react-icons/md";

import { useState } from "react";
import { hasPermission } from "../../utils";
import { useSelector } from "react-redux";
import { BtnLoader } from "../../components";

function OrderRow({
    order,
    isEditable,
    onEditToggle,
    onChange,
    hasEditPermission,
}) {
    return (
        <div key={order._id} className="border rounded p-4 shadow-sm bg-white">
            <div className="mb-2 flex justify-between items-center">
                <span className="text-sm font-semibold">
                    {order.referenceNo} - ({order.extOrderId})
                </span>
                {hasEditPermission && (
                    <button
                        className={`h-auto bg-transparent text-xl ${
                            isEditable ? "text-gray-600" : "text-green-500"
                        }`}
                        onClick={onEditToggle}
                    >
                        {isEditable ? <IoClose /> : <BiEditAlt />}
                    </button>
                )}
            </div>
            <div className="grid grid-cols-2 gap-4">
                {["debtGuarantee", "creditGuarantee"].map((field) => (
                    <div key={field}>
                        <label className="text-xs text-gray-500 block mb-1">
                            {field === "debtGuarantee"
                                ? "Debt Guarantee"
                                : "Credit Guarantee"}
                        </label>
                        <input
                            type="number"
                            className={`border px-2 py-1 rounded w-full text-sm ${
                                !isEditable ? "text-gray-500" : ""
                            }`}
                            value={order[field]}
                            disabled={!isEditable}
                            onChange={(e) => onChange(field, +e.target.value)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

function SelectedOrderList({ selectedOrders, removeOrder, proceed }) {
    return (
        <div className="flex-[1] border-l p-4">
            <h3 className="text-lg font-semibold mb-2">Selected Orders</h3>
            {selectedOrders.length === 0 ? (
                <p className="text-sm text-gray-400">No orders selected.</p>
            ) : (
                <ul className="mb-4 overflow-y-auto max-h-[50vh]">
                    {selectedOrders.map((order) => (
                        <li
                            key={order._id}
                            className="flex justify-between items-center text-sm py-1"
                        >
                            <div className="flex justify-between items-center gap-2">
                                <span>{order.referenceNo}</span> -
                                <span>{order.extOrderId}</span>
                            </div>
                            <button
                                className="h-auto bg-transparent text-red-500 text-xl"
                                onClick={() => removeOrder(order._id)}
                            >
                                <MdDelete />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <button
                onClick={proceed}
                className="bg-primary text-white px-4 py-2 rounded mt-2 w-full"
                disabled={selectedOrders.length === 0}
            >
                Proceed
            </button>
        </div>
    );
}

function ReviewEditableOrders({
    selectedOrders,
    setSelectedOrders,
    setReviewMode,
    handleConfirm,
    isConfirmLoading,
}) {
    const [searchTerm, setSearchTerm] = useState("");
    const [editableOrders, setEditableOrders] = useState([]);

    const { admin } = useSelector((state) => state.admin);

    const hasEditPermission = hasPermission({
        roles: admin?.roles,
        name: "visa-ext-guarantee-reverse",
        permission: "update",
    });

    return (
        <div className="h-[calc(100vh-200px)] flex flex-col w-full">
            <div className="py-4 border-b flex justify-between items-center">
                <input
                    type="text"
                    placeholder="Search by reference number / visa ID"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border px-3 py-2 rounded w-full text-sm"
                />
            </div>

            <div className="flex-1 overflow-y-auto py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedOrders
                    .filter(
                        (order) =>
                            order.referenceNo
                                ?.toLowerCase()
                                .includes(searchTerm.toLowerCase()) ||
                            order.extOrderId
                                ?.toLowerCase()
                                .includes(searchTerm.toLowerCase())
                    )
                    .map((order) => (
                        <OrderRow
                            key={order._id}
                            order={order}
                            isEditable={editableOrders.includes(order._id)}
                            hasEditPermission={hasEditPermission}
                            onEditToggle={() => {
                                setEditableOrders((prev) =>
                                    prev.includes(order._id)
                                        ? prev.filter((id) => id !== order._id)
                                        : [...prev, order._id]
                                );
                            }}
                            onChange={(field, value) =>
                                setSelectedOrders((prev) =>
                                    prev.map((o) =>
                                        o._id === order._id
                                            ? { ...o, [field]: value }
                                            : o
                                    )
                                )
                            }
                        />
                    ))}
            </div>

            <div className="p-4 border-t flex justify-between gap-2">
                <button
                    onClick={() => setReviewMode(false)}
                    className="bg-slate-200 text-textColor px-4 py-2 rounded w-full"
                >
                    Back
                </button>
                <button
                    disabled={isConfirmLoading}
                    onClick={handleConfirm}
                    className="px-4 py-2 rounded w-full"
                >
                    {isConfirmLoading ? <BtnLoader /> : "Confirm"}
                </button>
            </div>
        </div>
    );
}

export { OrderRow, SelectedOrderList, ReviewEditableOrders };
