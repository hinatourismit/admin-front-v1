import React, { useEffect, useRef, useState } from "react";
import { useHandleClickOutside } from "../../../hooks";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { BtnLoader, MultipleSelectDropdown } from "../../../components";
import DisplayTag from "../../../components/DisplayTag";
import axios from "../../../axios";

const VendorApproveModal = ({
    setIsModalOpen,
    setStatus,
    status,
    vendorId,
}) => {
    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => {
        setIsModalOpen(false);
    });

    const [data, setData] = useState({
        categories: [],
    });

    const [selectedSection, setSelectedSection] = useState("-chart-categories");

    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [categories, setCategories] = useState([]);

    const { jwtToken } = useSelector((state) => state.admin);
    const sections = {
        "-chart-categories": "Add Chart Account Categories",
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                "/account/chart/categories/all?skip=0&limit=0",
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setCategories(response?.data?.accountCategories);
        } catch (err) {
            console.log(err);
        }
    };

    const handleStatusChange = async (status, e) => {
        try {
            e.preventDefault();

            setIsLoading(true);
            await axios.patch(
                `/vendor/update/${vendorId}/status`,
                { status, categories: data.categories },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            setStatus(status);
            setIsLoading(false);
            setIsModalOpen(false);
        } catch (err) {
            setIsLoading(false);

            console.log(err);
        }
    };

    const removeElement = (key, index) => {
        try {
            setData((prev) => {
                return {
                    ...prev,
                    [key]: prev[key].filter((_, ind) => ind !== index),
                };
            });
        } catch (err) {
            console.log(err);
        }
    };

    const handleAccessChange = (selectedData, module) => {
        setData((prev) => {
            return { ...prev, [module]: selectedData };
        });
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[900px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <form action="" onSubmit={(e) => handleStatusChange("ok", e)}>
                    <>
                        <div className="flex items-center justify-between border-b p-4">
                            <h2 className="font-medium">
                                {sections[selectedSection]}
                            </h2>
                            <button
                                className="h-auto bg-transparent text-textColor text-xl"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <MdClose />
                            </button>
                        </div>
                        <div className="p-4">
                            <div
                                className={
                                    selectedSection === "-chart-categories"
                                        ? "block"
                                        : "hidden"
                                }
                            >
                                {" "}
                                <div className="grid grid-cols-3 gap-4 pt-2">
                                    <div>
                                        <label htmlFor="">
                                            Chart Of Account Categories
                                        </label>

                                        <MultipleSelectDropdown
                                            data={categories}
                                            displayName={"categoryName"}
                                            valueName={"_id"}
                                            selectedData={data?.categories}
                                            isForModal={true}
                                            setSelectedData={(selAccess) => {
                                                handleAccessChange(
                                                    selAccess,
                                                    "categories"
                                                );
                                            }}
                                            randomIndex={"categories"}
                                        />
                                        <DisplayTag
                                            data={data.categories}
                                            arrayItems={categories}
                                            removeFunction={removeElement}
                                            product={"categories"}
                                            displayName={"categoryName"}
                                        />
                                    </div>
                                </div>
                            </div>
                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                {selectedSection === "-chart-categories" && (
                                    <>
                                        {/* <button
                                            className="bg-slate-300 text-textColor px-[15px]"
                                            type="button"
                                            onClick={() =>
                                                setSelectedSection(
                                                    "-sales-representative"
                                                )
                                            }
                                        >
                                            Back
                                        </button> */}

                                        <button
                                            className="w-[160px]"
                                            onClick={(e) =>
                                                handleStatusChange("ok", e)
                                            }
                                        >
                                            {isLoading ? (
                                                <BtnLoader />
                                            ) : (
                                                "Submit"
                                            )}
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </>
                </form>
            </div>
        </div>
    );
};

export default VendorApproveModal;
