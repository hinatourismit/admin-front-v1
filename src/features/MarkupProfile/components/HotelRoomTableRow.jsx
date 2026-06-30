import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "../../../axios";
import HotelStarCategoryMarkupModal from "./HotelStarCategoryMarkupModal";
import RoomTypeListRow from "./RoomTypeListRow";
import HotelMarkupModal from "./HotelMarkupModal";
// import BookingsOrdersSingleRow from "./BookingsOrdersSingleRow";

export default function HotelRoomTypeTableRow({ hotel, type, setHotels }) {
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);
    const { profileId, marketId } = useParams();
    const { id } = useParams();

    const [hotelBedsRoomTypes, setHotelBedsRoomTypes] = useState([]);
    const [ottilaRoomTypes, setOttilaRoomTypes] = useState([]);
    const [contractRoomTypes, setContractRoomTypes] = useState([]);
    const [iolxRoomTypes, setIolxRoomTypes] = useState([]);
    const [isPageLoading, setIsPageLoading] = useState(false);

    const providerRoomTypes = [
        {
            name: "Contract",
            roomTypes: contractRoomTypes,
            setRoomTypes: setContractRoomTypes,
            isAvailable: Boolean(hotel?.contractId || hotel?._id),
            hasRoomTypeAvailable: true,
        },
        {
            name: "HotelBeds",
            roomTypes: hotelBedsRoomTypes,
            setRoomTypes: setHotelBedsRoomTypes,
            isAvailable: Boolean(hotel?.hbId),
            hasRoomTypeAvailable: true,
        },
        {
            name: "Ottila",
            roomTypes: ottilaRoomTypes,
            setRoomTypes: setOttilaRoomTypes,
            isAvailable: Boolean(hotel?.ottilaId),
            hasRoomTypeAvailable: false,
        },
        {
            name: "Iolx",
            roomTypes: iolxRoomTypes,
            setRoomTypes: setIolxRoomTypes,
            isAvailable: Boolean(hotel?.iolxId),
            hasRoomTypeAvailable: true,
        },
    ];

    const availableProviders = providerRoomTypes
        .filter(
            (provider) => provider.isAvailable && provider.hasRoomTypeAvailable
        )
        .map((provider) => ({
            name: provider.name,
        }));

    const [selectedProvider, setSelectedProvider] = useState(
        availableProviders[0]?.name
    );

    const handleProviderTabChange = (proiderName) => {
        setSelectedProvider(proiderName);
    };

    const fetchRoomTypes = async () => {
        try {
            setIsPageLoading(true);
            const provider = selectedProvider;
            let responseData = [];
            if (type === "market") {
                if (marketId) {
                    const response = await axios.get(
                        `/market/get-all-roomTypes/${hotel._id}/${marketId}/${provider}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                } else {
                    const response = await axios.get(
                        `/market/b2b/get-all-roomTypes/${hotel._id}/${id}/${provider}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                }
            } else {
                if (profileId) {
                    const response = await axios.get(
                        `/profile/get-all-roomTypes/${hotel._id}/${profileId}/${provider}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                } else {
                    const response = await axios.get(
                        `/profile/b2b/get-all-roomTypes/${hotel._id}/${id}/${provider}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                }
            }

            if (responseData?.length) {
                switch (provider) {
                    case providerRoomTypes[0].name:
                        providerRoomTypes[0].setRoomTypes(responseData);
                        break;
                    case providerRoomTypes[1].name:
                        providerRoomTypes[1].setRoomTypes(responseData);
                        break;
                    case providerRoomTypes[2].name:
                        providerRoomTypes[2].setRoomTypes(responseData);
                        break;

                    case providerRoomTypes[3].name:
                        providerRoomTypes[3].setRoomTypes(responseData);
                        break;

                    default:
                        providerRoomTypes[2].setRoomTypes(responseData);
                        break;
                }
            }

            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        if (selectedProvider && dropdownVisible) {
            fetchRoomTypes();
        }
    }, [selectedProvider, dropdownVisible]);

    return (
        <>
            <tr
                className={
                    "border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9] shadow-sm w-full" +
                    (dropdownVisible ? "bg-[#f3f6f9]" : "")
                }
            >
                {" "}
                <td
                    className="p-4 font-[600] "
                    onClick={() => {
                        setDropdownVisible(!dropdownVisible);
                    }}
                >
                    {dropdownVisible === true ? (
                        <>{`${hotel?.hotelName}`} </>
                    ) : (
                        <>
                            {" "}
                            <>{`${hotel?.hotelName}`} </>
                        </>
                    )}
                </td>
                <td className="p-4 flex justify-end">
                    {/* <button
                        className="w-[50px]"
                        onClick={() => setIsModalOpen(true)}
                    >
                        Edit{" "}
                    </button> */}
                </td>
                {/* )} */}
            </tr>
            {/* <tr>
                <td colSpan={7}>
                    <div className={`w-full`}>
                        <table
                            className={`w-full border shadow-lg
                     ${
                         dropdownVisible && isModalOpen === false
                             ? ""
                             : " hidden "
                     }
                    `}
                        >
                            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left w-full">
                                <tr>
                                    <th className="font-[500] p-3">
                                        RoomTypes{" "}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <RoomTypeListRow
                                    // key={index}
                                    hotelId={hotel._id}
                                    roomTypes={roomTypes}
                                    setRoomTypes={setRoomTypes}
                                    type={type}
                                />
                            </tbody>
                        </table>
                    </div>
                </td>
            </tr> */}

            <tr>
                <td colSpan={7}>
                    <div className={`w-full`}>
                        <div
                            className={`w-full border shadow-lg
                     ${
                         dropdownVisible && isModalOpen === false
                             ? ""
                             : " hidden "
                     }
                    `}
                        >
                            <HotelMarkup
                                hotelId={hotel?._id}
                                type={type}
                                dropdownVisible={dropdownVisible}
                            />
                            <table className="w-full border shadow-lg">
                                {" "}
                                <thead
                                    className={`bg-[#f3f6f9] text-grayColor text-[14px] text-left w-full`}
                                >
                                    <tr>
                                        <th className="font-[500] p-3">
                                            Room Type Markups
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <div className="">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-[13px] px-4 border-b border-b-dahsed">
                                                {providerRoomTypes.map(
                                                    (provider, idx) =>
                                                        provider.isAvailable &&
                                                        provider.hasRoomTypeAvailable && (
                                                            <button
                                                                key={idx}
                                                                className={
                                                                    "px-2 py-4 h-auto bg-transparent text-primaryColor font-medium rounded-none " +
                                                                    (selectedProvider ===
                                                                    provider.name
                                                                        ? "border-b border-b-orange-500"
                                                                        : "")
                                                                }
                                                                onClick={() => {
                                                                    handleProviderTabChange(
                                                                        provider.name
                                                                    );
                                                                }}
                                                            >
                                                                {provider.name}
                                                            </button>
                                                        )
                                                )}
                                            </div>
                                            <button
                                                className="w-[50px] mr-20"
                                                onClick={() =>
                                                    setIsModalOpen(true)
                                                }
                                            >
                                                Edit{" "}
                                            </button>
                                        </div>
                                        {providerRoomTypes.map(
                                            (provider, idx) =>
                                                provider.isAvailable &&
                                                provider.hasRoomTypeAvailable && (
                                                    <table
                                                        key={idx}
                                                        className={`w-full border shadow-lg   ${
                                                            dropdownVisible &&
                                                            provider.name ===
                                                                selectedProvider &&
                                                            isModalOpen ===
                                                                false
                                                                ? ""
                                                                : " hidden "
                                                        }`}
                                                    >
                                                        <tbody>
                                                            <RoomTypeListRow
                                                                // key={index}
                                                                hotelId={
                                                                    hotel._id
                                                                }
                                                                roomTypes={
                                                                    provider.roomTypes
                                                                }
                                                                setRoomTypes={
                                                                    provider.setRoomTypes
                                                                }
                                                                type={type}
                                                                provider={
                                                                    provider.name
                                                                }
                                                            />
                                                        </tbody>
                                                    </table>
                                                )
                                        )}
                                    </div>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </td>
            </tr>

            {isModalOpen ? (
                <HotelMarkupModal
                    setIsModalOpen={setIsModalOpen}
                    hotelId={hotel._id}
                    providerRoomTypes={providerRoomTypes}
                    setHotels={setHotels}
                    type={type}
                    setDropdownVisible={setDropdownVisible}
                    providers={availableProviders}
                />
            ) : (
                ""
            )}
        </>
    );
}

const HotelMarkup = ({ hotelId, type, dropdownVisible }) => {
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [isEdit, setIsEdit] = useState({ index: -1, show: false });
    const [data, setData] = useState([]);

    const { jwtToken } = useSelector((state) => state.admin);
    const { profileId, marketId } = useParams();
    const { id } = useParams();

    const fetchHotelProfileMarkup = async () => {
        try {
            setIsPageLoading(true);
            let responseData = [];
            if (type === "market") {
                if (marketId) {
                    const response = await axios.get(
                        `/market/get-all-hotel-markups/${hotelId}/${marketId}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                } else {
                    const response = await axios.get(
                        `/market/b2b/get-all-hotel-markups/${hotelId}/${id}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                }
            } else {
                if (profileId) {
                    const response = await axios.get(
                        `/profile/get-all-hotel-markups/${hotelId}/${profileId}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                } else {
                    const response = await axios.get(
                        `/profile/b2b/get-all-hotel-markups/${hotelId}/${id}`,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );

                    responseData = response.data;
                }
            }

            setData(responseData);
            setIsPageLoading(false);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        if (dropdownVisible && hotelId) {
            fetchHotelProfileMarkup();
        }
    }, [dropdownVisible]);

    const HotelMarkupRow = ({ provider, idx, hotelId, providerId }) => {
        const [formData, setFormData] = useState({
            hotelId: hotelId,
            providerId,
            markupType: provider?.markupDetails?.markupType,
            markup: provider?.markupDetails?.markup,
        });

        const handleChange = (e) => {
            setFormData((prev) => {
                return { ...prev, [e.target.name]: e.target.value };
            });
        };

        const handleSubmit = async (e) => {
            e.preventDefault();

            if (type === "market") {
                if (marketId) {
                    const response = await axios.post(
                        `/market/update-hotel-markup-profile/${marketId}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                } else {
                    const response = await axios.post(
                        `/market/b2b/update-hotel-markup-profile/${id}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                }
            } else {
                if (profileId) {
                    const response = await axios.post(
                        `/profile/update-hotel-markup-profile/${profileId}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                } else {
                    const response = await axios.post(
                        `/profile/b2b/update-hotel-markup-profile/${id}`,
                        formData,
                        {
                            headers: { authorization: `Bearer ${jwtToken}` },
                        }
                    );
                }
            }

            setData((prev) => {
                const updatedData = [...prev];
                updatedData[idx].markupDetails = {
                    markup: formData.markup,
                    markupType: formData.markupType,
                }; // Update the specific item at index idx
                return updatedData;
            });

            setIsEdit({ index: -1, show: false });

            setIsEdit(false);
        };

        return (
            <tr className="border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9]">
                <td className="p-3"> {idx + 1}</td>
                <td className="p-3"> {provider?.name}</td>
                {isEdit.index !== -1 && isEdit.index === idx && isEdit.show ? (
                    <td className="p-3">
                        <select
                            name="markupType"
                            value={formData.markupType || ""}
                            onChange={handleChange}
                        >
                            <option value="" hidden>
                                Markup Type
                            </option>
                            <option value="flat">flat</option>
                            <option value="percentage">percentage</option>
                        </select>{" "}
                    </td>
                ) : (
                    <td className="p-3 capitalize">
                        <span>
                            {formData.markupType ? formData.markupType : "N/A"}{" "}
                        </span>
                    </td>
                )}
                {isEdit.index !== -1 && isEdit.index === idx && isEdit.show ? (
                    <td className="p-3">
                        <input
                            type="number"
                            name="markup"
                            value={formData.markup || ""}
                            onChange={handleChange}
                            className="h-[100%] arrow-hidden p-0 px-2 border-1 w-[150px]"
                        />
                    </td>
                ) : (
                    <td className="p-3 capitalize">
                        <span>{formData.markup}</span>
                    </td>
                )}
                {isEdit.index !== -1 && isEdit.index === idx && isEdit.show ? (
                    <td className="p-3" onClick={handleSubmit}>
                        <button className="w-[50px] bg-green-500">
                            Apply{" "}
                        </button>
                    </td>
                ) : (
                    <td
                        className="p-3"
                        onClick={() => setIsEdit({ index: idx, show: true })}
                    >
                        <button className="w-[50px]">Edit </button>
                    </td>
                )}
            </tr>
        );
    };

    return (
        <table className="w-full border shadow-lg">
            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left w-full">
                <tr className="">
                    <th className="font-[500] p-3">Hotel Markups Index </th>
                    <th className="font-[500] p-3">Provider </th>
                    <th className="font-[500] p-3">Markup Type </th>
                    <th className="font-[500] p-3">Markup </th>
                    <th className="font-[500] p-3">Edit </th>
                </tr>
            </thead>
            <tbody className="text-sm">
                {data.map((provider, idx) => (
                    <HotelMarkupRow
                        key={provider?._id}
                        idx={idx}
                        provider={provider}
                        hotelId={hotelId}
                        providerId={provider?._id}
                    />
                ))}
            </tbody>
        </table>
    );
};
