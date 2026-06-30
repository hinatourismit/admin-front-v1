import React, { useState } from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import useFormattedDate from "../../../hooks/useFormattedDate";
import usePricingChanging from "../../../hooks/usePricingChange";
import useSeasonChange from "../../../hooks/useSeasonChange";

export default function ActivityPrivateCostingTable({
    setPricing,
    pricing,
    seasons,
    type,
    vendors,
    vehicles,
    isVendor,
}) {
    const [data, setData] = useState("");
    const addNewRow = (e) => {
        e.preventDefault();
        setPricing((prev) => [
            ...prev,
            {
                fromDate: "",
                toDate: "",
                netAmount: "",
                vatAmount: "",
                govtChargeAmount: "",
                vendorId: "",
            },
        ]);
    };

    const deleteRow = (e, index) => {
        e.preventDefault();

        setPricing((prev) => {
            // Create a copy of the previous array without the element at the specified index
            const updatedPricing = prev.filter((_, i) => i !== index);

            return updatedPricing;
        });
    };
    const [handleChange] = usePricingChanging(setPricing);

    const { formattedDate } = useFormattedDate();

    const [handleSeasonChange] = useSeasonChange(setPricing, seasons);

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-[#f3f6f9] text-grayColor text-[14px]">
                    <tr>
                        <th className="p-2 border w-[35px]">
                            <div className="flex items-center justify-center">
                                <button
                                    className="w-[25px] h-[25px] rounded-full bg-green-500"
                                    onClick={(e) => addNewRow(e)}
                                >
                                    +
                                </button>
                            </div>
                        </th>{" "}
                        {isVendor && (
                            <th className="font-[500] p-2 border">Vendor</th>
                        )}
                        <th className="font-[500] p-2 border">Vehicle</th>
                        <th className="font-[500] p-2 border">Season</th>
                        <th className="font-[500] p-2 border">From Date</th>
                        <th className="font-[500] p-2 border">To Date</th>
                        {type === "vendor" ? (
                            <>
                                {" "}
                                <th className="font-[500] p-2 border"> Cost</th>
                                <th className="font-[500] p-2 border"> Vat</th>
                                <th className="font-[500] p-2 border">
                                    {" "}
                                    Govt Charge
                                </th>
                            </>
                        ) : (
                            <>
                                {" "}
                                <th className="font-[500] p-2 border">
                                    {" "}
                                    Price
                                </th>
                            </>
                        )}
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {pricing?.map((price, index) => (
                        <tr
                            key={index}
                            className="border-b border-tableBorderColor"
                        >
                            <td className="p-2 border w-[35px] min-w-[35px]">
                                <div className="flex items-center justify-center">
                                    <button
                                        className="w-[25px] h-[25px] rounded-full bg-red-500"
                                        onClick={(e) => {
                                            deleteRow(e, index);
                                        }}
                                    >
                                        -
                                    </button>
                                </div>
                            </td>{" "}
                            {isVendor && (
                                <td className="p-2 border w-[35px] min-w-[35px]">
                                    <select
                                        name="vendorId"
                                        value={price.vendorId || ""}
                                        onChange={(e) =>
                                            handleChange(e, index, pricing)
                                        }
                                        id=""
                                        className="capitalize"
                                    >
                                        <option value="" hidden>
                                            Select Vendors
                                        </option>
                                        {vendors?.map((vendor, index) => {
                                            return (
                                                <option
                                                    value={vendor?._id}
                                                    key={index}
                                                    className="capitalize"
                                                >
                                                    {vendor?.name}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </td>
                            )}
                            <td className="p-2 border w-[35px] min-w-[35px]">
                                <select
                                    name="vehicleTypeId"
                                    value={price.vehicleTypeId || ""}
                                    onChange={(e) =>
                                        handleChange(e, index, pricing)
                                    }
                                    id=""
                                    className="capitalize"
                                >
                                    <option value="" hidden>
                                        Select Vehicle
                                    </option>
                                    {vehicles?.map((vendor, index) => {
                                        return (
                                            <option
                                                value={vendor?._id}
                                                key={index}
                                                className="capitalize"
                                            >
                                                {vendor?.name}
                                            </option>
                                        );
                                    })}
                                </select>
                            </td>
                            <td className="p-2 border w-[35px] min-w-[35px]">
                                <select
                                    name="country"
                                    // value={data || ""}
                                    onChange={(e) =>
                                        handleSeasonChange(e, index)
                                    }
                                    id=""
                                    className="capitalize"
                                >
                                    <option value="" hidden>
                                        Select Season
                                    </option>
                                    {seasons?.map((season, index) => {
                                        return (
                                            <option
                                                value={season?._id}
                                                key={index}
                                                className="capitalize"
                                            >
                                                {season?.name}
                                            </option>
                                        );
                                    })}
                                </select>
                            </td>
                            <td className="border w-[140px] min-w-[140px]">
                                <input
                                    type="date"
                                    name="fromDate"
                                    value={formattedDate(price?.fromDate) || ""}
                                    onChange={(e) =>
                                        handleChange(e, index, pricing)
                                    }
                                    className="h-[100%] px-2 border-0"
                                />
                            </td>
                            <td className="border w-[140px] min-w-[140px]">
                                <input
                                    type="date"
                                    name="toDate"
                                    value={formattedDate(price?.toDate) || ""}
                                    onChange={(e) =>
                                        handleChange(e, index, pricing)
                                    }
                                    className="h-[100%]  px-2  border-0"
                                />
                            </td>
                            {type === "vendor" ? (
                                <>
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="netAmount"
                                            value={price?.netAmount}
                                            onChange={(e) =>
                                                handleChange(
                                                    e,
                                                    index,
                                                    pricing,
                                                    "netAmount",
                                                    "vatAmount"
                                                )
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="vatAmount"
                                            value={price?.vatAmount}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="govtChargeAmount"
                                            value={price?.govtChargeAmount}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>
                                </>
                            ) : (
                                <input
                                    type="number"
                                    name="price"
                                    value={price?.price}
                                    onChange={(e) =>
                                        handleChange(e, index, pricing)
                                    }
                                    className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                />
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
