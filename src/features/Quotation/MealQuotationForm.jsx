import React, { useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    addMeal,
    removeSelectedMeal,
    changeMealCount,
    changeMealPerPersonPrice,
    handleQuotationDisableChange,
    replaceMeal,
    changeMeal,
} from "../../redux/slices/quotationSlice";

import SingleMeal from "./SingleMeal";
import { useHandleClickOutside } from "../../hooks";
import axios from "../../axios";
import { BtnLoader, PageLoader } from "../../components";

export default function MealQuotationForm({ isEdit }) {
    const dispatch = useDispatch();
    const dropdownRef = useRef();

    const { jwtToken } = useSelector((state) => state.admin);

    const {
        selectedMeals,
        selectedMealsIds,
        isMealQuotationDisabled,
        noOfAdults,
        noOfChildren,
        checkInDate,
        isResellerDisabled,
        selectedReseller,
    } = useSelector((state) => state.quotations);

    const [meals, setMeals] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isPriceLoading, setIsPriceLoading] = useState(false);

    useHandleClickOutside(dropdownRef, () => setIsDropdownOpen(false));

    const fetchMeals = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get(`/quotations/inital/meals/all`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setMeals(response.data);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMeals();
    }, []);

    const handleCheckAllPrices = async () => {
        try {
            setIsPriceLoading(true);

            const payload = {
                date: checkInDate,
                meals: selectedMeals.map((meal) => ({ mealId: meal.mealId })),
                reseller: isResellerDisabled
                    ? undefined
                    : selectedReseller?.resellerId,
            };

            const response = await axios.post(
                "/quotations/inital/selected/meals",
                payload,
                { headers: { authorization: `Bearer ${jwtToken}` } },
            );

            if (response?.data?.length) {
                response.data.forEach((meal) => {
                    dispatch(replaceMeal({ meal, priceLoaded: true }));
                });
            }

            selectedMeals.forEach((meal) => {
                const found = response?.data?.find(
                    (m) => m?.mealId === meal.mealId,
                );
                if (!found) {
                    dispatch(
                        changeMeal({
                            mealId: meal.mealId,
                            key: "error",
                            value: "Price not found",
                        }),
                    );
                }
            });
        } catch (error) {
            console.error(error);
        } finally {
            setIsPriceLoading(false);
        }
    };

    const handleCheckSinglePrice = async (meal) => {
        try {
            dispatch(
                changeMeal({
                    mealId: meal.mealId,
                    key: "isPriceLoading",
                    value: true,
                }),
            );

            const payload = {
                date: checkInDate,
                meals: selectedMeals.map((meal) => ({ mealId: meal.mealId })),
                reseller: isResellerDisabled
                    ? undefined
                    : selectedReseller?.resellerId,
            };

            const response = await axios.post(
                "/quotations/inital/selected/meals",
                payload,
                { headers: { authorization: `Bearer ${jwtToken}` } },
            );

            if (response?.data?.length) {
                response.data.forEach((m) => {
                    dispatch(replaceMeal({ meal: m, priceLoaded: true }));
                });
            } else {
                dispatch(
                    changeMeal({
                        mealId: meal.mealId,
                        key: "error",
                        value: "Price not found",
                    }),
                );
            }
        } catch (error) {
            console.error(error);
            dispatch(
                changeMeal({
                    mealId: meal.mealId,
                    key: "error",
                    value: "Something went wrong",
                }),
            );
        } finally {
            dispatch(
                changeMeal({
                    mealId: meal.mealId,
                    key: "isPriceLoading",
                    value: false,
                }),
            );
        }
    };

    const filteredMeals = useMemo(() => {
        if (!searchText.trim()) return meals;
        return meals.filter((meal) =>
            meal.mealName?.toLowerCase().includes(searchText.toLowerCase()),
        );
    }, [searchText, meals]);

    const totals = useMemo(() => {
        let adultTotal = 0;
        let childTotal = 0;
        selectedMeals?.forEach((meal) => {
            adultTotal += (meal?.adultPrice || 0) * (meal?.count || 1);
            childTotal += (meal?.childPrice || 0) * (meal?.count || 1);
        });
        return { adultTotal, childTotal };
    }, [selectedMeals]);

    return (
        <div>
            <div className="flex items-center mb-7 gap-4">
                <input
                    type="checkbox"
                    className="w-[16px] h-[16px]"
                    checked={!isMealQuotationDisabled}
                    onChange={(e) =>
                        dispatch(
                            handleQuotationDisableChange({
                                name: "isMealQuotationDisabled",
                                value: !e.target.checked,
                            }),
                        )
                    }
                />
                <h1 className="text-base font-[600] text-blue-500">
                    Meal Quotation
                </h1>
            </div>

            {!isMealQuotationDisabled && (
                <>
                    <div className="flex items-start gap-[2em]">
                        <label className="w-[100%] max-w-[180px]">Meals</label>

                        <div className="w-full">
                            {/* ── Search dropdown ── */}
                            <div className="relative" ref={dropdownRef}>
                                <input
                                    type="text"
                                    placeholder="Search meals..."
                                    value={searchText}
                                    onChange={(e) =>
                                        setSearchText(e.target.value)
                                    }
                                    onFocus={() => setIsDropdownOpen(true)}
                                />

                                {isDropdownOpen && (
                                    <div className="absolute top-[100%] left-0 right-0 bg-white max-h-[200px] overflow-y-auto shadow-lg">
                                        {isLoading ? (
                                            <div className="p-5 flex justify-center">
                                                <PageLoader />
                                            </div>
                                        ) : filteredMeals.length === 0 ? (
                                            <div className="p-5 text-center text-gray-500 text-sm">
                                                No Meals Found
                                            </div>
                                        ) : (
                                            filteredMeals.map((meal) => {
                                                const isSelected =
                                                    selectedMealsIds?.includes(
                                                        meal._id,
                                                    );
                                                return (
                                                    <div
                                                        key={meal._id}
                                                        className={
                                                            "flex items-center gap-[10px] px-4 py-[7px] hover:bg-[#f6f6f6] text-sm " +
                                                            (isSelected
                                                                ? "cursor-not-allowed"
                                                                : "cursor-pointer")
                                                        }
                                                        onClick={() => {
                                                            if (!isSelected) {
                                                                dispatch(
                                                                    addMeal({
                                                                        meal,
                                                                    }),
                                                                );
                                                                setIsDropdownOpen(
                                                                    false,
                                                                );
                                                            }
                                                        }}
                                                    >
                                                        <span
                                                            className={
                                                                "flex items-center justify-center w-[18px] h-[18px] rounded-full " +
                                                                (isSelected
                                                                    ? "bg-green-200 text-green-500"
                                                                    : "bg-blue-200 text-blue-500")
                                                            }
                                                        >
                                                            {isSelected
                                                                ? "-"
                                                                : "+"}
                                                        </span>
                                                        <span>
                                                            {meal.mealName}
                                                        </span>
                                                    </div>
                                                );
                                            })
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="mt-5">
                                {!selectedMeals?.length ? (
                                    <span className="text-sm text-gray-500">
                                        No Meals Selected
                                    </span>
                                ) : (
                                    [...selectedMeals]
                                        .slice()
                                        .reverse()
                                        .map((meal) => (
                                            <SingleMeal
                                                key={meal.mealId}
                                                meal={meal}
                                                isEdit={isEdit}
                                                isPriceLoadingParent={
                                                    isPriceLoading
                                                }
                                                onCheckPrice={() =>
                                                    handleCheckSinglePrice(meal)
                                                }
                                            />
                                        ))
                                )}
                            </div>
                        </div>
                    </div>

                    {selectedMeals?.length ? (
                        <div>
                            <button
                                className="px-2 text-sm bg-green-500"
                                disabled={isPriceLoading}
                                onClick={() =>
                                    !isPriceLoading && handleCheckAllPrices()
                                }
                            >
                                {isPriceLoading ? (
                                    <BtnLoader />
                                ) : (
                                    "Check All Prices"
                                )}
                            </button>
                        </div>
                    ) : null}

                    <div className="flex items-start gap-[2em] mt-8 text-sm">
                        <label className="w-[100%] max-w-[180px]">
                            Per Person Adult Total
                        </label>
                        <span className="font-medium">
                            {totals.adultTotal.toFixed(2)} AED
                        </span>
                    </div>

                    <div className="flex items-start gap-[2em] mt-5 text-sm">
                        <label className="w-[100%] max-w-[180px]">
                            Per Person Child Total
                        </label>
                        <span className="font-medium">
                            {totals.childTotal.toFixed(2)} AED
                        </span>
                    </div>
                </>
            )}
        </div>
    );
}
