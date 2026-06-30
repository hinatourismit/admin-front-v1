import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    removeSelectedMeal,
    replaceMeal,
    changeMeal,
    changeMealCount,
} from "../../../redux/slices/quotationSlice";
import axios from "../../../axios";
import { Loader } from "../../../components";

export default function SingleMeal({
    meal,
    isRemovable = false,
    setNewMealIds,
    disableAll = false,
    isPriceLoadingParent = false,
}) {
    const dispatch = useDispatch();
    const { jwtToken } = useSelector((state) => state.admin);
    const { isResellerDisabled, selectedReseller } = useSelector(
        (state) => state.quotations,
    );

    const handleCheckPrice = async () => {
        try {
            dispatch(
                changeMeal({
                    mealId: meal.mealId,
                    key: "isPriceLoading",
                    value: true,
                }),
            );

            const { data } = await axios.post(
                `/quotations/inital/selected/meals`,
                {
                    meals: [{ mealId: meal.mealId }],
                    reseller: isResellerDisabled
                        ? undefined
                        : selectedReseller?.resellerId,
                },
                { headers: { Authorization: `Bearer ${jwtToken}` } },
            );

            if (data?.[0]) {
                dispatch(
                    replaceMeal({
                        meal: {
                            ...meal,
                            adultPrice: data[0].adultPrice,
                            childPrice: data[0].childPrice,
                            adultCost: data[0].adultCost,
                            childCost: data[0].childCost,
                            originalAdultPrice: data[0].adultPrice,
                            originalChildPrice: data[0].childPrice,
                            priceLoaded: true,
                            isPriceLoading: false,
                        },
                        priceLoaded: true,
                    }),
                );
            }
        } catch (err) {
            dispatch(
                changeMeal({
                    mealId: meal.mealId,
                    key: "isPriceLoading",
                    value: false,
                }),
            );
            console.log(err);
        }
    };

    return (
        <div className="border rounded p-4 bg-white mb-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        className="w-4 h-4"
                        checked={true}
                        disabled={!isRemovable || disableAll}
                        onChange={() => {
                            dispatch(removeSelectedMeal(meal.mealId));

                            setNewMealIds?.((prev) =>
                                prev.filter((id) => id !== meal.mealId),
                            );
                        }}
                    />
                    <span className="font-medium text-sm">{meal.mealName}</span>
                </div>
            </div>

            {!disableAll && (
                <>
                    {/* Count */}
                    <div className="flex items-center gap-3 mb-3 text-sm">
                        <span>Count:</span>
                        <div className="flex items-center gap-2">
                            <button
                                className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full text-base"
                                onClick={() =>
                                    dispatch(
                                        changeMealCount({
                                            mealId: meal.mealId,
                                            value: Math.max(
                                                1,
                                                (meal.count || 1) - 1,
                                            ),
                                        }),
                                    )
                                }
                            >
                                -
                            </button>
                            <span>{meal.count || 1}</span>
                            <button
                                className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full text-base"
                                onClick={() =>
                                    dispatch(
                                        changeMealCount({
                                            mealId: meal.mealId,
                                            value: (meal.count || 1) + 1,
                                        }),
                                    )
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {!meal.priceLoaded && (
                        <div className="mb-3">
                            <button
                                onClick={handleCheckPrice}
                                disabled={
                                    meal?.isPriceLoading || isPriceLoadingParent
                                }
                                className="text-blue-500 text-sm bg-transparent h-auto underline"
                            >
                                {meal?.isPriceLoading ||
                                isPriceLoadingParent ? (
                                    <Loader />
                                ) : (
                                    "Check Price"
                                )}
                            </button>
                        </div>
                    )}

                    {meal.priceLoaded && (
                        <>
                            <div className="flex gap-10 mb-3">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {meal.isCustomPrice
                                            ? "Per Count Adult Price:"
                                            : "Adult Price:"}
                                    </p>
                                    {meal.isCustomPrice ? (
                                        <input
                                            type="number"
                                            value={meal.adultPrice}
                                            onChange={(e) =>
                                                dispatch(
                                                    changeMeal({
                                                        mealId: meal.mealId,
                                                        key: "adultPrice",
                                                        value: e.target.value,
                                                    }),
                                                )
                                            }
                                            className="border px-2 py-1 w-[120px] arrow-hidden"
                                        />
                                    ) : (
                                        <p className="font-medium">
                                            {(
                                                meal.adultPrice *
                                                (meal.count || 1)
                                            ).toFixed(2)}{" "}
                                            AED
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {meal.isCustomPrice
                                            ? "Per Count Child Price:"
                                            : "Child Price:"}
                                    </p>
                                    {meal.isCustomPrice ? (
                                        <input
                                            type="number"
                                            value={meal.childPrice}
                                            onChange={(e) =>
                                                dispatch(
                                                    changeMeal({
                                                        mealId: meal.mealId,
                                                        key: "childPrice",
                                                        value: e.target.value,
                                                    }),
                                                )
                                            }
                                            className="border px-2 py-1 w-[120px] arrow-hidden"
                                        />
                                    ) : (
                                        <p className="font-medium">
                                            {(
                                                meal.childPrice *
                                                (meal.count || 1)
                                            ).toFixed(2)}{" "}
                                            AED
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    id={`custom-${meal.mealId}`}
                                    checked={meal.isCustomPrice || false}
                                    onChange={(e) => {
                                        const checked = e.target.checked;
                                        dispatch(
                                            changeMeal({
                                                mealId: meal.mealId,
                                                key: "isCustomPrice",
                                                value: checked,
                                            }),
                                        );
                                        if (!checked) {
                                            dispatch(
                                                changeMeal({
                                                    mealId: meal.mealId,
                                                    key: "adultPrice",
                                                    value:
                                                        meal.originalAdultPrice ??
                                                        meal.adultPrice,
                                                }),
                                            );

                                            dispatch(
                                                changeMeal({
                                                    mealId: meal.mealId,
                                                    key: "childPrice",
                                                    value:
                                                        meal.originalChildPrice ??
                                                        meal.childPrice,
                                                }),
                                            );
                                        }
                                    }}
                                    className="w-4 h-4"
                                />
                                <label htmlFor={`custom-${meal.mealId}`}>
                                    Use Custom Price
                                </label>
                            </div>
                            <div className="flex gap-10 mt-2">
                                <p className="text-blue-600 text-sm font-medium">
                                    Final:{" "}
                                    {(
                                        (Number(meal.adultPrice) || 0) *
                                        (meal.count || 1)
                                    ).toFixed(2)}{" "}
                                    AED
                                </p>

                                <p className="text-blue-600 text-sm font-medium">
                                    Final:{" "}
                                    {(
                                        (Number(meal.childPrice) || 0) *
                                        (meal.count || 1)
                                    ).toFixed(2)}{" "}
                                    AED
                                </p>
                            </div>
                        </>
                    )}
                </>
            )}

            {disableAll && (
                <div className="text-sm text-gray-500">
                    Count: {meal.count} | Adult: {meal.adultPrice} | Child:{" "}
                    {meal.childPrice}
                </div>
            )}
        </div>
    );
}
