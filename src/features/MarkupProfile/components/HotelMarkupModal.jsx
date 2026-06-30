import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";
import axios from "../../../axios";
import { useHandleClickOutside } from "../../../hooks";
import { BtnLoader, MultipleSelectDropdown } from "../../../components";
import { useParams } from "react-router-dom";

export default function HotelMarkupModal({
    setIsModalOpen,
    type,
    hotelId,
    // roomTypes,
    // setRoomTypes,
    providerRoomTypes,
    setDropdownVisible,
    providers,
}) {
    const [selectedProviders, setSelectedProviders] = useState([]);

    const [formData, setFormData] = useState({
        hotelId: hotelId,
        markupType: "flat",
        markup: 0,
        // markupTypeApi: "flat",
        // markupApi: 0,
        isEdit: false,
        providers: selectedProviders,
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { profileId, marketId, id } = useParams();

    const wrapperRef = useRef();
    // useHandleClickOutside(wrapperRef, () => setIsMarkupModalView(false));
    const { jwtToken } = useSelector((state) => state.admin);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedProviders.length)
            return setError("Please select a Provider");
        try {
            if (type === "market") {
                if (marketId) {
                    const response = await axios.post(
                        `/market/update-hotel-profile/${marketId}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                } else {
                    const response = await axios.post(
                        `/market/b2b/update-hotel-profile/${id}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                }
            } else {
                if (profileId) {
                    const response = await axios.post(
                        `/profile/update-hotel-profile/${profileId}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                } else {
                    const response = await axios.post(
                        `/profile/b2b/update-hotel-profile/${id}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                }
            }

            const setRoomTypeCb = (prev) => {
                return prev.map((room) => {
                    return {
                        ...room, // Spread the existing properties of room
                        markupType: formData.markupType,
                        markup: formData.markup,
                        // markupTypeApi: formData.markupTypeApi,
                        // markupApi: formData.markupApi,
                        isEdit: false,
                    };
                });
            };

            formData.providers.forEach((provider) => {
                switch (provider) {
                    case providerRoomTypes[0].name:
                        providerRoomTypes[0].setRoomTypes(setRoomTypeCb);
                        break;
                    case providerRoomTypes[1].name:
                        providerRoomTypes[1].setRoomTypes(setRoomTypeCb);
                        break;
                    case providerRoomTypes[2].name:
                        providerRoomTypes[2].setRoomTypes(setRoomTypeCb);
                        break;

                    default:
                        providerRoomTypes[2].setRoomTypes(setRoomTypeCb);
                        break;
                }
            });

            setDropdownVisible(false);

            setIsModalOpen(false);
        } catch (err) {
            console.log(err);
        }
    };
    const handleChange = (e) => {
        setFormData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleProviderChange = (selected) => {
        setSelectedProviders(selected);
        setFormData((prev) => {
            return { ...prev, providers: selected };
        });
    };
    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium mb-2">Apply Markup</h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form
                        action=""
                        onSubmit={(e) => {
                            handleSubmit(e);
                        }}
                    >
                        <div>
                            <label htmlFor="">Hotel Provider *</label>
                            <MultipleSelectDropdown
                                data={providers}
                                displayName={"name"}
                                valueName={"name"}
                                selectedData={selectedProviders}
                                setSelectedData={(val) =>
                                    handleProviderChange(val)
                                }
                                randomIndex={"name" + 1}
                                isForModal={true}
                                selectAll={true}
                            />
                        </div>
                        <div className="mt-4">
                            <label htmlFor="">Markup Type *</label>
                            <select
                                name="markupType"
                                value={formData.markupType || ""}
                                onChange={handleChange}
                                id=""
                                required
                            >
                                <option value="percentage">Percentage</option>
                                <option value="flat">Flat</option>
                            </select>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="">Markup *</label>
                            <input
                                type="number"
                                value={formData.markup || ""}
                                name="markup"
                                onChange={handleChange}
                                placeholder="Enter Markup"
                                required
                            />
                        </div>
                        {/* <div className="mt-4">
                            <label htmlFor="">Api Markup Type *</label>
                            <select
                                name="markupTypeApi"
                                value={formData.markupTypeApi || ""}
                                onChange={handleChange}
                                id=""
                                required
                            >
                                <option value="percentage">Percentage</option>
                                <option value="flat">Flat</option>
                            </select>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="">Api Markup *</label>
                            <input
                                type="number"
                                value={formData.markupApi || ""}
                                name="markupApi"
                                onChange={handleChange}
                                placeholder="Enter Markup"
                                required
                            />
                        </div> */}
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button className="w-[160px]">
                                {isLoading ? <BtnLoader /> : "Apply Markup"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
