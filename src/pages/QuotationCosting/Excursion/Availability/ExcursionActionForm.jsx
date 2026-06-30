import { useCallback, useEffect, useRef, useState } from "react";

import { MdClose } from "react-icons/md";

import { BtnLoader, PageLoader } from "../../../../components";
import axios from "../../../../axios";
import { useSelector } from "react-redux";
import ExcursionQuotationForm from "./ExcursionQuotationForm";
import SingleExcursion from "./SingleExcursion";
import { useHandleClickOutside } from "../../../../hooks";
import { addExcusrsion } from "../../../../redux/slices/quotationSlice";
import { useDispatch } from "react-redux";
import { toast } from "../../../../utils/toast";

const ExcursionActionForm = ({
    action,
    closeParentModal,
    currentExcursion,
    setAction,
    setReloadQtnCostings,
    excursionQtId,
    quotationId,
    amendmentId,
}) => {
    const { selectedExcursionsIds, selectedExcursions } = useSelector(
        (state) => state.quotations
    );

    const [error, setError] = useState("");
    const wrapperRef = useRef();
    const [isSubmitLoading, setIsSubmitLoading] = useState(false);
    const [excursionType, setExcursionType] = useState("all");
    const [newExcursionIds, setNewExcursionIds] = useState([]);

    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async () => {
        try {
            setError("");
            setIsSubmitLoading(true);
            if (action === "add") {
                const excursionQtEntries = selectedExcursions.filter((exc) =>
                    newExcursionIds.includes(exc.excursionId)
                );
                for (const excursion of excursionQtEntries) {
                    if (!excursion.priceLoaded) {
                        setError(
                            "Please load price for all selected excursions before submitting"
                        );
                        setIsSubmitLoading(false);
                        return;
                    }
                }

                await axios.post(
                    `/quotations/costing/add/excursion`,
                    {
                        quotationId,
                        amendmentId,
                        excursionQtEntries,
                        excursionQtId,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
                // setQuotation((prev) => ({
                //     ...prev,
                //     amendmentscosting:
                //         prev.amendmentscosting?.map((amendment) => ({
                //             ...amendment,
                //             hotelQuotation: {
                //                 ...amendment.hotelQuotation,
                //                 stays:
                //                     hotelQt.stays?.map((stay) => ({
                //                         ...stay,
                //                         hotels: [...stay.hotels, hotels[0]],
                //                     })) || [],
                //             },
                //         })) || [],
                // }));
            } else if (action === "update") {
                const excursionQtEntry = selectedExcursions.find(
                    (exc) => exc.excursionId === currentExcursion.excursionId
                );

                if (!excursionQtEntry.priceLoaded) {
                    setError(
                        "Please load price for the excursion before submitting"
                    );
                    setIsSubmitLoading(false);
                    return;
                }
                await axios.post(
                    `/quotations/costing/update/excursion`,
                    {
                        quotationId,
                        amendmentId,
                        excursionQtEntry,
                        excursionQtId,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else if (action === "remove") {
                await axios.post(
                    `/quotations/costing/remove/excursion`,
                    {
                        quotationId,
                        amendmentId,
                        excursionQtEntry: selectedExcursions.find(
                            (exc) =>
                                exc.excursionId === currentExcursion.excursionId
                        ),
                        excursionQtId,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );

                // setHotelQt((prev) => ({
                //     ...prev,
                //     stays:
                //         prev.stays?.map((stay) => ({
                //             ...stay,
                //             hotels:
                //                 stay.hotels?.filter(
                //                     (h) => h._id !== item._id
                //                 ) || [],
                //         })) || [],
                // }));

                // setQuotation((prev) => ({
                //     ...prev,
                //     amendmentscosting:
                //         prev.amendmentscosting?.map((amendment) => ({
                //             ...amendment,
                //             hotelQuotation: {
                //                 ...amendment.hotelQuotation,
                //                 stays:
                //                     hotelQt.stays?.map((stay) => ({
                //                         ...stay,
                //                         hotels:
                //                             stay.hotels?.filter(
                //                                 (h) => h._id !== item._id
                //                             ) || [],
                //                     })) || [],
                //             },
                //         })) || [],
                // }));
            }
            setReloadQtnCostings((prev) => prev + 1);
            setIsSubmitLoading(false);
            toast.success(`Excursion costing ${action}ed successfully`);
            setAction((prev) => ({
                ...prev,
                excursion: "",
            }));
            // window.location.reload();
        } catch (err) {
            setIsSubmitLoading(false);
            console.log(err);
            setError(err.response?.data.error);
        }
    };

    return (
        <div className="fixed inset-0  w-full h-full bg-[#fff5] flex items-center justify-center z-10 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-[1300px] md:h-[600px] h-[720px] rounded shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto p-5 flex flex-col"
            >
                <div className="font-medium flex items-center justify-between border-b p-4 flex-shrink-0">
                    <p>
                        <span className="capitalize">
                            {action} Excursion Rates
                        </span>
                    </p>
                    <button
                        onClick={() => closeParentModal()}
                        className="h-auto bg-transparent text-textColor text-xl"
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="border border-dashed p-5 mt-4 flex-1 overflow-y-auto bg-[#f9f9f9]">
                    <div className="flex flex-col gap-4">
                        {" "}
                        <ExcursionTypeRadio
                            hidden={action !== "add"}
                            setExcursionType={setExcursionType}
                        />
                        <ExcursionSearchBar
                            hidden={action !== "add"}
                            jwtToken={jwtToken}
                            selectedExcursionsIds={selectedExcursionsIds}
                            setNewExcursionIds={setNewExcursionIds}
                            excursionType={excursionType}
                        />
                        <SelectedExcursionsList
                            selectedExcursions={selectedExcursions}
                            isRemovable={action === "add"}
                            currentExcursion={currentExcursion}
                            newExcursionIds={newExcursionIds}
                            setNewExcursionIds={setNewExcursionIds}
                            disableAll={action === "remove"}
                        />
                        {/* <ExcursionQuotationForm /> */}
                    </div>
                </div>
                <div className="flex justify-between mt-6">
                    <span className="text-sm block text-red-500 mt-2">
                        {error}
                    </span>

                    <button
                        className="w-[150px]  capitalize"
                        onClick={() => {
                            handleSubmit();
                        }}
                        disabled={isSubmitLoading}
                    >
                        {isSubmitLoading ? <BtnLoader /> : action + " Costing"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExcursionActionForm;

const ExcursionTypeRadio = ({ hidden = false, setExcursionType }) => {
    return (
        <div className={hidden ? "hidden" : ""}>
            <label htmlFor="" className="w-[100%] max-w-[180px]"></label>
            <div className="w-full flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-[10px]">
                    <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        name="excursion-transfer-type"
                        defaultChecked
                        onChange={() => setExcursionType("all")}
                    />
                    <label htmlFor="" className="mb-0">
                        Ticket
                    </label>
                </div>
                <div className="flex items-center gap-[10px]">
                    <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        name="excursion-transfer-type"
                        onChange={() => setExcursionType("shared")}
                    />
                    <label htmlFor="" className="mb-0">
                        Shared
                    </label>
                </div>
                <div className="flex items-center gap-[10px]">
                    <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        name="excursion-transfer-type"
                        onChange={() => setExcursionType("private")}
                    />
                    <label htmlFor="" className="mb-0">
                        Private
                    </label>
                </div>
            </div>
        </div>
    );
};

const SelectedExcursionsList = ({
    selectedExcursions,
    isRemovable,
    currentExcursion,
    newExcursionIds,
    setNewExcursionIds,
    disableAll,
}) => {
    return (
        <div className="flex items-start">
            <div className="w-full">
                {Array.isArray(selectedExcursions) &&
                selectedExcursions.length > 0 ? (
                    [...selectedExcursions]
                        .reverse()
                        .map(
                            (excursion) =>
                                (currentExcursion?.excursionId ===
                                    excursion.excursionId ||
                                    newExcursionIds.includes(
                                        excursion.excursionId
                                    )) && (
                                    <SingleExcursion
                                        key={excursion?.excursionId}
                                        excursion={excursion}
                                        isPriceLoadingParent={false}
                                        isRemovable={isRemovable}
                                        setNewExcursionIds={setNewExcursionIds}
                                        disableAll={disableAll}
                                    />
                                )
                        )
                ) : (
                    <span className="text-sm text-gray-500">
                        No Excursions Selected!
                    </span>
                )}
            </div>
        </div>
    );
};

const ExcursionSearchBar = ({
    selectedExcursionsIds,
    jwtToken,
    hidden = false,
    setNewExcursionIds,
    excursionType,
}) => {
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [allExcursions, setAllExcursions] = useState([]);

    const dropdownWrapperRef = useRef();
    useHandleClickOutside(dropdownWrapperRef, () => setIsDropdownOpen(false));

    const dispatch = useDispatch();

    const fetchAllExcursions = async () => {
        try {
            setAllExcursions([]);

            setIsLoading(true);
            const response = await axios.get(
                `/quotations/inital/excursions/all`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setAllExcursions(response.data);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchAllExcursions();
    }, [jwtToken]);
    return (
        <div className={"w-full " + (hidden ? "hidden" : "")}>
            <div className="relative" ref={dropdownWrapperRef}>
                <input
                    type="text"
                    placeholder="Search here..."
                    onChange={(e) => setSearchText(e.target.value)}
                    onFocus={() => setIsDropdownOpen(true)}
                />
                {isDropdownOpen && (
                    <div className="absolute top-[100%] left-0 right-0 bg-[#fff] max-h-[200px] overflow-y-auto shadow-lg">
                        {isLoading ? (
                            <div className="flex items-center justify-center h-full gap-[10px] p-5">
                                <span className="text-sm text-gray-500">
                                    <PageLoader />{" "}
                                </span>
                            </div>
                        ) : (
                            <>
                                {allExcursions?.length < 1 ? (
                                    <div className="flex items-center justify-center h-full gap-[10px] p-5">
                                        <span className="text-sm text-gray-500">
                                            No Excursions Found
                                        </span>
                                    </div>
                                ) : (
                                    allExcursions
                                        ?.filter((excursion) => {
                                            if (
                                                !searchText ||
                                                searchText.trim() === ""
                                            )
                                                return true; // return all
                                            return excursion.activity?.name
                                                ?.toLowerCase()
                                                .includes(
                                                    searchText.toLowerCase()
                                                );
                                        })
                                        ?.map((excursion, index) => {
                                            return (
                                                <div
                                                    key={index}
                                                    className={
                                                        "flex items-center gap-[10px] px-4 py-[7px] hover:bg-[#f6f6f6] cursor-pointer text-sm " +
                                                        (selectedExcursionsIds?.includes(
                                                            excursion?.activityId
                                                        )
                                                            ? "cursor-not-allowed"
                                                            : "cursor-pointer")
                                                    }
                                                    onClick={() => {
                                                        if (
                                                            !selectedExcursionsIds?.includes(
                                                                excursion?.activityId
                                                            )
                                                        ) {
                                                            dispatch(
                                                                addExcusrsion({
                                                                    excursion,
                                                                    // excursionTransferType,
                                                                    excursionType,
                                                                })
                                                            );
                                                            setNewExcursionIds(
                                                                (prev) => [
                                                                    ...prev,
                                                                    excursion?.activityId,
                                                                ]
                                                            );
                                                            setIsDropdownOpen(
                                                                false
                                                            );
                                                        }
                                                    }}
                                                >
                                                    <span
                                                        className={
                                                            "flex items-center justify-center w-[18px] h-[18px] min-w-[18px] min-h-[18px] rounded-full " +
                                                            (selectedExcursionsIds?.includes(
                                                                excursion?.activityId
                                                            )
                                                                ? "bg-green-200 text-green-500"
                                                                : "bg-blue-200 text-blue-500")
                                                        }
                                                    >
                                                        {selectedExcursionsIds?.includes(
                                                            excursion?.activityId
                                                        )
                                                            ? "-"
                                                            : "+"}
                                                    </span>
                                                    <span className="leading-[22px]">
                                                        {
                                                            excursion?.activity.name?.split(
                                                                "+"
                                                            )[0]
                                                        }{" "}
                                                        <span className="text-blue-500">
                                                            {excursion?.activity.name?.split(
                                                                "+"
                                                            )[1] &&
                                                                "+ " +
                                                                    excursion?.activity?.name?.split(
                                                                        "+"
                                                                    )[1]}
                                                        </span>
                                                        <span className="capitalize text-gray-500">
                                                            {" "}
                                                            -{" "}
                                                            {excursion?.excursionType ===
                                                            "ticket"
                                                                ? "Ticket With Transfer"
                                                                : excursion?.excursionType}
                                                        </span>
                                                    </span>
                                                </div>
                                            );
                                        })
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
