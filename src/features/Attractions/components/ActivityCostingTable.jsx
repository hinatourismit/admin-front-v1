import React, { useState } from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import { SelectDropdown } from "../../../components";
import useFormattedDate from "../../../hooks/useFormattedDate";
import usePricingChanging from "../../../hooks/usePricingChange";
import usePricingChange from "../../../hooks/usePricingChange";
import useSeasonChange from "../../../hooks/useSeasonChange";
import ReactDOM from "react-dom";

export default function ActivityCostingTable({
    setPricing,
    pricing,
    seasons,
    type,
    vendors,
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
                adultNetAmount: "",
                adultVatAmount: "",
                adultGovtChargeAmount: "",
                childNetAmount: "",
                childVatAmount: "",
                childGovtChargeAmount: "",
                infantNetAmount: "",
                infantVatAmount: "",
                infantGovtChargeAmount: "",
            },
        ]);
    };

    const handleDetailsChange = ({ index, name, value }) => {
        setPricing((prev) =>
            prev.map((item, i) =>
                i === index ? { ...item, [name]: value } : item
            )
        );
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
                        </th>
                        {isVendor && (
                            <th className="font-[500] p-2 border">Vendors</th>
                        )}

                        <th className="font-[500] p-2 border">Season</th>
                        <th className="font-[500] p-2 border">From Date</th>
                        <th className="font-[500] p-2 border">To Date</th>
                        {type === "vendor" ? (
                            <>
                                <th className="font-[500] p-2 border">
                                    Adult Cost
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Adult Tax
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Adult Govt CHarge
                                </th>
                                <th className="font-[500] p-2 border">
                                    Child Cost
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Child Tax
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Child Govt CHarge
                                </th>
                                <th className="font-[500] p-2 border">
                                    Infant Cost
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Infant Tax
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Infant Govt CHarge
                                </th>
                            </>
                        ) : (
                            <>
                                <th className="font-[500] p-2 border">
                                    Adult price
                                </th>
                                <th className="font-[500] p-2 border">
                                    Child Price
                                </th>{" "}
                                <th className="font-[500] p-2 border">
                                    Infant Price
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
                                <td className="p-2 border w-[35px] min-w-[150px] relative">
                                    <div className="absolute left-0 top-0 mt-1 ">
                                        <SelectDropdown
                                            data={vendors || []}
                                            valueName={"_id"}
                                            displayName={"name"}
                                            placeholder="Select vendorId"
                                            selectedData={price?.vendorId || ""}
                                            setSelectedData={(val) => {
                                                handleDetailsChange({
                                                    name: "vendorId",
                                                    value: val,
                                                    index,
                                                });
                                            }}
                                            // disabled={!isEditPermission}
                                        />
                                    </div>
                                </td>
                            )}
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
                                            name="adultNetAmount"
                                            value={price?.adultNetAmount}
                                            onChange={(e) =>
                                                handleChange(
                                                    e,
                                                    index,
                                                    pricing,
                                                    "adultNetAmount",
                                                    "adultVatAmount"
                                                )
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="adultVatAmount"
                                            value={price?.adultVatAmount}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="adultGovtChargeAmount"
                                            value={price?.adultGovtChargeAmount}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="childNetAmount"
                                            value={price?.childNetAmount}
                                            onChange={(e) =>
                                                handleChange(
                                                    e,
                                                    index,
                                                    pricing,
                                                    "childNetAmount",
                                                    "childVatAmount"
                                                )
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="childVatAmount"
                                            value={price?.childVatAmount}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="childGovtChargeAmount"
                                            value={
                                                price?.childGovtChargeAmount ||
                                                0
                                            }
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="infantNetAmount"
                                            value={price?.infantNetAmount}
                                            onChange={(e) =>
                                                handleChange(
                                                    e,
                                                    index,
                                                    pricing,
                                                    "infantNetAmount",
                                                    "infantVatAmount"
                                                )
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="infantVatAmount"
                                            value={price?.infantVatAmount}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="infantGovtChargeAmount"
                                            value={
                                                price?.infantGovtChargeAmount ||
                                                0
                                            }
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>{" "}
                                </>
                            ) : (
                                <>
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="adultPrice"
                                            value={price?.adultPrice}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="childPrice"
                                            value={price?.childPrice}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>
                                    <td className="border w-[100px] min-w-[100px]">
                                        <input
                                            type="number"
                                            name="infantPrice"
                                            value={price?.infantPrice}
                                            onChange={(e) =>
                                                handleChange(e, index, pricing)
                                            }
                                            className="h-[100%] arrow-hidden p-0 px-2 border-0"
                                        />
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
