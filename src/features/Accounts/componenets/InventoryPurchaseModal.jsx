import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";
import axios from "../../../axios";
import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader } from "../../../components";
import { formatDate } from "../../../utils";

export default function InventoryPurchaseModal({
    setIsModal,
    selectedTransaction,
}) {
    const [data, setData] = useState({
        payment: "",
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const wrapperRef = useRef();

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };
    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            const response = await axios.patch(
                `/account/inventory/status/${selectedTransaction._id}`,
                { payment: data.payment },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            setIsModal(false);
        } catch (e) {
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
                className="bg-[#fff] w-full max-h-[90vh] max-w-[800px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Mark Payment</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsModal(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form action="" onSubmit={handleSubmit}>
                        <table className="w-full">
                            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                <tr>
                                    <th className="font-[500] p-3">Vendor</th>
                                    <th className="font-[500] p-3">Product</th>
                                    <th className="font-[500] p-3">
                                        Date & Time
                                    </th>
                                    <th className="font-[500] p-3">
                                        Total Amount
                                    </th>{" "}
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                <tr className="border-b border-tableBorderColor">
                                    <td className="p-3 capitalize">
                                        <span>
                                            {
                                                selectedTransaction?.vendorId
                                                    ?.name
                                            }{" "}
                                            (
                                            {
                                                selectedTransaction?.vendorId
                                                    ?.vendorCode
                                            }
                                            )
                                        </span>
                                    </td>
                                    <td className="p-3 capitalize">
                                        {selectedTransaction?.productType ||
                                            "N/A"}
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {selectedTransaction.createdAt
                                            ? formatDate(
                                                  selectedTransaction.createdAt,
                                                  true
                                              )
                                            : "N/A"}
                                    </td>
                                    <td className="p-3 whitespace-nowrap">
                                        {selectedTransaction?.totalCost?.toFixed(
                                            2
                                        ) || 0.0}{" "}
                                        AED
                                    </td>{" "}
                                </tr>
                            </tbody>
                        </table>
                        <div className="mt-4 grid grid-cols-3">
                            <div>
                                {" "}
                                <label htmlFor="">Payment Type *</label>
                                <select
                                    name="payment"
                                    value={data?.payment || ""}
                                    onChange={handleChange}
                                >
                                    <option value="" hidden>
                                        Payment
                                    </option>
                                    <option value="cash">Cash</option>
                                    <option value="credit">Credit</option>
                                </select>{" "}
                            </div>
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
                                onClick={() => setIsModal(false)}
                            >
                                Cancel
                            </button>
                            <button className="w-[160px]">
                                {isLoading ? <BtnLoader /> : "Submit "}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
