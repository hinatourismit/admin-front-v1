import { useEffect, useRef, useState } from "react";
import { MdClose } from "react-icons/md";
import { BtnLoader } from "../../../components";
import axios from "../../../axios";
import { useSelector, useDispatch } from "react-redux";
import { useHandleClickOutside } from "../../../hooks";
import {
    addMeal,
    removeSelectedMeal,
    replaceMeal,
    changeMeal,
} from "../../../redux/slices/quotationSlice";
import { toast } from "../../../utils/toast";
import SingleMeal from "./SingleMeal";

const MealActionForm = ({
    action,
    closeParentModal,
    currentMeal,
    setAction,
    setReloadQtnCostings,
    mealQtId,
    quotationId,
    amendmentId,
}) => {
    const { selectedMeals, selectedMealsIds } = useSelector(
        (state) => state.quotations,
    );
    const { jwtToken } = useSelector((state) => state.admin);

    const dispatch = useDispatch();
    const [error, setError] = useState("");
    const wrapperRef = useRef();
    const [isSubmitLoading, setIsSubmitLoading] = useState(false);
    const [newMealIds, setNewMealIds] = useState([]);

    const handleClose = () => {
        newMealIds.forEach((id) => {
            dispatch(removeSelectedMeal(id));
        });

        closeParentModal();
    };
    const handleSubmit = async () => {
        try {
            setError("");
            setIsSubmitLoading(true);

            if (action === "add") {
                const mealQtEntries = selectedMeals.filter((m) =>
                    newMealIds.includes(m.mealId),
                );

                for (const meal of mealQtEntries) {
                    if (!meal.priceLoaded) {
                        setError(
                            "Please load price for all selected meals before submitting",
                        );
                        setIsSubmitLoading(false);
                        return;
                    }
                }

                await axios.post(
                    `/quotations/costing/add/meal`,
                    { quotationId, amendmentId, mealQtEntries, mealQtId },
                    { headers: { Authorization: `Bearer ${jwtToken}` } },
                );
            } else if (action === "update") {
                const mealQtEntry = selectedMeals.find(
                    (m) => m.mealId === currentMeal.mealId,
                );

                if (!mealQtEntry?.priceLoaded) {
                    setError(
                        "Please load price for the meal before submitting",
                    );
                    setIsSubmitLoading(false);
                    return;
                }

                await axios.post(
                    `/quotations/costing/update/meal`,
                    { quotationId, amendmentId, mealQtEntry, mealQtId },
                    { headers: { Authorization: `Bearer ${jwtToken}` } },
                );
            } else if (action === "remove") {
                await axios.post(
                    `/quotations/costing/remove/meal`,
                    {
                        quotationId,
                        amendmentId,
                        mealQtEntry: selectedMeals.find(
                            (m) => m.mealId === currentMeal.mealId,
                        ),
                        mealQtId,
                    },
                    { headers: { Authorization: `Bearer ${jwtToken}` } },
                );
            }

            setReloadQtnCostings((prev) => prev + 1);
            setIsSubmitLoading(false);
            toast.success(`Meal costing ${action}ed successfully`);
            closeParentModal();
        } catch (err) {
            setIsSubmitLoading(false);
            console.log(err);
            setError(err.response?.data?.error);
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-10">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-[1000px] md:h-[500px] h-[600px] rounded shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto p-5 flex flex-col"
            >
                <div className="font-medium flex items-center justify-between border-b p-4 flex-shrink-0">
                    <p>
                        <span className="capitalize">{action} Meal Rates</span>
                    </p>
                    <button
                        onClick={() => handleClose()}
                        className="h-auto bg-transparent text-textColor text-xl"
                    >
                        <MdClose />
                    </button>
                </div>

                <div className="border border-dashed p-5 mt-4 flex-1 overflow-y-auto bg-[#f9f9f9]">
                    <div className="flex flex-col gap-4">
                        <MealSearchBar
                            hidden={action !== "add"}
                            jwtToken={jwtToken}
                            selectedMealsIds={selectedMealsIds}
                            setNewMealIds={setNewMealIds}
                        />
                        <SelectedMealsList
                            selectedMeals={selectedMeals}
                            isRemovable={action === "add"}
                            currentMeal={currentMeal}
                            newMealIds={newMealIds}
                            setNewMealIds={setNewMealIds}
                            disableAll={action === "remove"}
                        />
                    </div>
                </div>

                <div className="flex justify-between mt-6">
                    <span className="text-sm block text-red-500 mt-2">
                        {error}
                    </span>
                    <button
                        className="w-[150px] capitalize"
                        onClick={handleSubmit}
                        disabled={isSubmitLoading}
                    >
                        {isSubmitLoading ? <BtnLoader /> : action + " Costing"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MealActionForm;

// ── Search Bar ──
const MealSearchBar = ({
    jwtToken,
    hidden = false,
    selectedMealsIds,
    setNewMealIds,
}) => {
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [allMeals, setAllMeals] = useState([]);
    const dropdownWrapperRef = useRef();
    useHandleClickOutside(dropdownWrapperRef, () => setIsDropdownOpen(false));
    const dispatch = useDispatch();

    const fetchAllMeals = async () => {
        try {
            setAllMeals([]);
            setIsLoading(true);
            const { data } = await axios.get(`/quotations/inital/meals/all`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            setAllMeals(data);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAllMeals();
    }, [jwtToken]);

    return (
        <div className={"w-full " + (hidden ? "hidden" : "")}>
            <div className="relative" ref={dropdownWrapperRef}>
                <input
                    type="text"
                    placeholder="Search meal..."
                    onChange={(e) => setSearchText(e.target.value)}
                    onFocus={() => setIsDropdownOpen(true)}
                />
                {isDropdownOpen && (
                    <div className="absolute top-[100%] left-0 right-0 bg-[#fff] max-h-[200px] overflow-y-auto shadow-lg z-10">
                        {isLoading ? (
                            <div className="flex items-center justify-center h-full gap-[10px] p-5">
                                <span className="text-sm text-gray-500">
                                    Loading...
                                </span>
                            </div>
                        ) : allMeals?.length < 1 ? (
                            <div className="flex items-center justify-center h-full gap-[10px] p-5">
                                <span className="text-sm text-gray-500">
                                    No Meals Found
                                </span>
                            </div>
                        ) : (
                            allMeals
                                ?.filter((meal) => {
                                    if (!searchText || searchText.trim() === "")
                                        return true;
                                    return meal.mealName
                                        ?.toLowerCase()
                                        .includes(searchText.toLowerCase());
                                })
                                ?.map((meal, index) => {
                                    const isSelected =
                                        selectedMealsIds?.includes(
                                            meal._id?.toString(),
                                        );
                                    return (
                                        <div
                                            key={index}
                                            className={
                                                "flex items-center gap-[10px] px-4 py-[7px] hover:bg-[#f6f6f6] text-sm " +
                                                (isSelected
                                                    ? "cursor-not-allowed"
                                                    : "cursor-pointer")
                                            }
                                            onClick={() => {
                                                if (!isSelected) {
                                                    dispatch(addMeal({ meal }));
                                                    setNewMealIds((prev) => [
                                                        ...prev,
                                                        meal._id?.toString(),
                                                    ]);
                                                    setIsDropdownOpen(false);
                                                }
                                            }}
                                        >
                                            <span
                                                className={
                                                    "flex items-center justify-center w-[18px] h-[18px] min-w-[18px] min-h-[18px] rounded-full " +
                                                    (isSelected
                                                        ? "bg-green-200 text-green-500"
                                                        : "bg-blue-200 text-blue-500")
                                                }
                                            >
                                                {isSelected ? "-" : "+"}
                                            </span>
                                            <span className="leading-[22px]">
                                                {meal.mealName}
                                                <span className="text-gray-500 ml-2">
                                                    — Adult: {meal.adultPrice},
                                                    Child: {meal.childPrice}
                                                </span>
                                            </span>
                                        </div>
                                    );
                                })
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// ── Selected Meals List ──
const SelectedMealsList = ({
    selectedMeals,
    isRemovable,
    currentMeal,
    newMealIds,
    setNewMealIds,
    disableAll,
}) => {
    return (
        <div className="flex items-start">
            <div className="w-full">
                {Array.isArray(selectedMeals) && selectedMeals.length > 0 ? (
                    [...selectedMeals]
                        .reverse()
                        .map(
                            (meal) =>
                                (currentMeal?.mealId === meal.mealId ||
                                    newMealIds.includes(meal.mealId)) && (
                                    <SingleMeal
                                        key={meal.mealId}
                                        meal={meal}
                                        isRemovable={isRemovable}
                                        setNewMealIds={setNewMealIds}
                                        disableAll={disableAll}
                                        isPriceLoadingParent={false}
                                    />
                                ),
                        )
                ) : (
                    <span className="text-sm text-gray-500">
                        No Meals Selected!
                    </span>
                )}
            </div>
        </div>
    );
};
