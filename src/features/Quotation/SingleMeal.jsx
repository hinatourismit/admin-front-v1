import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    addMeal,
    removeSelectedMeal,
    changeMealCount,
    changeMealPerPersonPrice,
    changeMeal,
} from "../../redux/slices/quotationSlice";

import { Loader } from "../../components";

export default function SingleMeal({
    meal,
    isEdit,
    isPriceLoadingParent,
    onCheckPrice,
}) {
    const dispatch = useDispatch();

    const [isPriceLoading, setIsPriceLoading] = useState(isPriceLoadingParent);
    const [error, setError] = useState("");

    const { selectedMealsIds, noOfAdults, noOfChildren } = useSelector(
        (state) => state.quotations,
    );

    const isSelected = selectedMealsIds?.includes(meal?.mealId);

    useEffect(() => {
        setIsPriceLoading(isPriceLoadingParent);
        meal?.error && setError(meal?.error);
    }, [isPriceLoadingParent, meal?.error]);

    const increase = () => {
        dispatch(
            changeMealCount({ mealId: meal?.mealId, value: meal?.count + 1 }),
        );
    };

    const decrease = () => {
        if (meal?.count > 1) {
            dispatch(
                changeMealCount({
                    mealId: meal?.mealId,
                    value: meal?.count - 1,
                }),
            );
        }
    };

    return (
        <div className="mb-6 bg-[#f6f6f6] p-4">
            <div className="flex items-start gap-[10px]">
                <input
                    type="checkbox"
                    className="w-[16px] h-[16px] min-w-[16px] min-h-[16px] mt-[4px]"
                    checked={isSelected}
                    onChange={() => {
                        if (isSelected) {
                            dispatch(removeSelectedMeal(meal?.mealId));
                        } else {
                            dispatch(addMeal({ meal }));
                        }
                    }}
                />
                <label className="mb-0 font-[500]">{meal?.mealName}</label>
            </div>

            {isSelected && (
                <>
                    {!meal?.priceLoaded ? (
                        <div className="mt-4 flex items-center gap-2 justify-between">
                            <span
                                className={
                                    "px-2 text-sm " +
                                    (!isPriceLoading && !meal?.isPriceLoading
                                        ? "hover:cursor-pointer text-blue-500 hover:underline"
                                        : "opacity-50 cursor-not-allowed")
                                }
                                onClick={() =>
                                    !isPriceLoading &&
                                    !meal?.isPriceLoading &&
                                    onCheckPrice()
                                }
                            >
                                {isPriceLoading || meal?.isPriceLoading ? (
                                    <Loader />
                                ) : (
                                    "Check Price"
                                )}
                            </span>
                            {error && (
                                <span className="text-sm text-red-500 block">
                                    {error}
                                </span>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center mt-4 gap-3">
                                <label className="m-0 text-sm">
                                    Meal Count:
                                </label>

                                <button
                                    onClick={decrease}
                                    className={
                                        "h-5 px-1 bg-gray-200 rounded-full text-sm text-black " +
                                        (meal?.count <= 1
                                            ? "cursor-not-allowed opacity-50"
                                            : "")
                                    }
                                    disabled={meal?.count <= 1}
                                >
                                    -
                                </button>

                                <span className="text-sm text-center font-semibold">
                                    {meal?.count}
                                </span>

                                <button
                                    onClick={increase}
                                    className="h-5 px-1 bg-gray-200 rounded-full text-sm text-black"
                                >
                                    +
                                </button>
                            </div>

                            {!meal?.isCustomPrice && (
                                <div className="text-sm grid grid-cols-2 gap-4 items-start mt-4">
                                    <div className="flex flex-col space-y-2">
                                        <span className="font-medium text-gray-700">
                                            Adult Price:
                                        </span>
                                        <span className="font-medium">
                                            {Number(
                                                (meal?.adultPrice || 0) *
                                                    (meal?.count || 1),
                                            ).toFixed(2)}{" "}
                                            AED
                                        </span>
                                    </div>
                                    <div className="flex flex-col space-y-2">
                                        <span className="font-medium text-gray-700">
                                            Child Price:
                                        </span>
                                        <span className="font-medium">
                                            {Number(
                                                (meal?.childPrice || 0) *
                                                    (meal?.count || 1),
                                            ).toFixed(2)}{" "}
                                            AED
                                        </span>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    <div className="flex items-center space-x-2 mb-2 mt-4">
                        <input
                            type="checkbox"
                            id={`customMealPrice-${meal?.mealId}`}
                            checked={Boolean(meal?.isCustomPrice)}
                            onChange={(e) => {
                                const isChecked = e.target.checked;

                                dispatch(
                                    changeMeal({
                                        mealId: meal?.mealId,
                                        key: "isCustomPrice",
                                        value: isChecked,
                                    }),
                                );

                                if (!isChecked) {
                                    const originalAdult =
                                        meal?.originalAdultPrice ??
                                        meal?.adultPrice ??
                                        0;
                                    const originalChild =
                                        meal?.originalChildPrice ??
                                        meal?.childPrice ??
                                        0;
                                    const count = meal?.count || 1;

                                    dispatch(
                                        changeMeal({
                                            mealId: meal?.mealId,
                                            key: "adultPrice",
                                            value: originalAdult,
                                        }),
                                    );
                                    dispatch(
                                        changeMeal({
                                            mealId: meal?.mealId,
                                            key: "childPrice",
                                            value: originalChild,
                                        }),
                                    );
                                    dispatch(
                                        changeMeal({
                                            mealId: meal?.mealId,
                                            key: "perPersonAdultPrice",
                                            value: originalAdult * count,
                                        }),
                                    );
                                    dispatch(
                                        changeMeal({
                                            mealId: meal?.mealId,
                                            key: "perPersonChildPrice",
                                            value: originalChild * count,
                                        }),
                                    );
                                }
                            }}
                            className="cursor-pointer accent-blue-600 w-4"
                        />
                        <label
                            htmlFor={`customMealPrice-${meal?.mealId}`}
                            className="cursor-pointer text-gray-700 font-medium mt-1.5"
                        >
                            Use Custom Price
                        </label>
                    </div>

                    {meal?.isCustomPrice && (
                        <div className="text-sm grid grid-cols-2 gap-4 items-start">
                            <div className="flex flex-col space-y-2">
                                <span className="font-medium text-gray-700">
                                   Per Count Adult Price:
                                </span>
                                <div className="flex flex-col gap-1">
                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        value={meal?.adultPrice ?? ""}
                                        onChange={(e) => {
                                            const val =
                                                parseFloat(e.target.value) || 0;
                                            dispatch(
                                                changeMeal({
                                                    mealId: meal?.mealId,
                                                    key: "adultPrice",
                                                    value: val,
                                                }),
                                            );
                                            dispatch(
                                                changeMeal({
                                                    mealId: meal?.mealId,
                                                    key: "perPersonAdultPrice",
                                                    value:
                                                        val *
                                                        (meal?.count || 1),
                                                }),
                                            );
                                        }}
                                        className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                    />
                                    <div className="text-blue-600 text-sm font-semibold mt-1">
                                        Final:{" "}
                                        {Number(
                                            (meal?.adultPrice || 0) *
                                                (meal?.count || 1),
                                        ).toFixed(2)}{" "}
                                        AED
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col space-y-2">
                                <span className="font-medium text-gray-700">
                                    Per Count Child Price:
                                </span>
                                <div className="flex flex-col gap-1">
                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        value={meal?.childPrice ?? ""}
                                        onChange={(e) => {
                                            const val =
                                                parseFloat(e.target.value) || 0;
                                            dispatch(
                                                changeMeal({
                                                    mealId: meal?.mealId,
                                                    key: "childPrice",
                                                    value: val,
                                                }),
                                            );
                                            dispatch(
                                                changeMeal({
                                                    mealId: meal?.mealId,
                                                    key: "perPersonChildPrice",
                                                    value:
                                                        val *
                                                        (meal?.count || 1),
                                                }),
                                            );
                                        }}
                                        className="border-b border-gray-300 w-20 h-8 text-right focus:outline-none focus:border-blue-500"
                                    />
                                    <div className="text-blue-600 text-sm font-semibold mt-1">
                                        Final:{" "}
                                        {Number(
                                            (meal?.childPrice || 0) *
                                                (meal?.count || 1),
                                        ).toFixed(2)}{" "}
                                        AED
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
