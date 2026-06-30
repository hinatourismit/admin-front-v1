import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { MdClose } from "react-icons/md";

import axios from "../../../axios";
import { BtnLoader, SelectDropdown } from "../../../components";
import { useHandleClickOutside } from "../../../hooks";

export default function UpsertHotelProvidersModal({
  setHotelProviders,
  upserHotelProviderModel,
  setUpserHotelProviderModel,
  selectedProvider,
  hotelProviders,
}) {
  const [data, setData] = useState({
    name: (upserHotelProviderModel?.isEdit && selectedProvider?.name) || "",
    email: (upserHotelProviderModel?.isEdit && selectedProvider?.email) || "",
    address:
      (upserHotelProviderModel?.isEdit && selectedProvider?.address) || "",
    country:
      (upserHotelProviderModel?.isEdit && selectedProvider?.country?._id) || "",
    website:
      (upserHotelProviderModel?.isEdit && selectedProvider?.website) || "",
    phoneNumber:
      (upserHotelProviderModel?.isEdit && selectedProvider?.phoneNumber) || "",
    isActive: upserHotelProviderModel?.isEdit
      ? selectedProvider?.isActive
      : true,
    configurations: {
      hasRoomTypeAvailable: upserHotelProviderModel?.isEdit
        ? selectedProvider.configurations?.hasRoomTypeAvailable
        : true,
      genderRequired: upserHotelProviderModel?.isEdit
        ? selectedProvider.configurations?.genderRequired
        : false,
      ageRequired: upserHotelProviderModel?.isEdit
        ? selectedProvider.configurations?.ageRequired
        : false,
      allGuestDetailsRequired: upserHotelProviderModel?.isEdit
        ? selectedProvider.configurations?.allGuestDetailsRequired
        : false,
    },
  });

  const { countries } = useSelector((state) => state.general);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const wrapperRef = useRef();
  useHandleClickOutside(wrapperRef, () =>
    setUpserHotelProviderModel({ isEdit: false, isOpen: false })
  );
  const { jwtToken } = useSelector((state) => state.admin);
  console.log(data);

  const handleChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;

    const key = e.target.name;

    // setData((prev) => {
    //   return { ...prev, [key]: value };
    // });
    changeData(key, value);
  };

  const changeData = (key, value) => {
    setData((prev) => {
      const updatedData = { ...prev };

      const keys = key?.split(".");

      if (keys && keys.length > 1) {
        const [mainKey, nestedKey] = keys;

        updatedData[mainKey] = updatedData[mainKey] || {};

        // Update the nested property
        updatedData[mainKey][nestedKey] = value;
      } else {
        updatedData[key] = value;
      }

      return updatedData;
    });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setIsLoading(true);
      setError("");

      if (upserHotelProviderModel?.isEdit) {
        const response = await axios.patch(
          `/hotels/providers/update/${selectedProvider?._id}`,
          data,
          {
            headers: { Authorization: `Bearer ${jwtToken}` },
          }
        );
        const tempHotelProviders = hotelProviders;
        const objIndex = tempHotelProviders?.findIndex((item) => {
          return item?._id === response?.data?._id;
        });
        tempHotelProviders[objIndex] = response.data;
        setHotelProviders(tempHotelProviders);
      } else {
        const response = await axios.post("/hotels/providers/add", data, {
          headers: { Authorization: `Bearer ${jwtToken}` },
        });
        setHotelProviders((prev) => {
          return [response.data, ...prev];
        });
      }
      setUpserHotelProviderModel({ isOpen: false, isEdit: false });
    } catch (err) {
      setError(err?.response?.data?.error || "Something went wrong, Try again");
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
      <div
        ref={wrapperRef}
        className="bg-[#fff] w-full max-h-[90vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-medium mb-2">
            {upserHotelProviderModel?.isEdit
              ? "Update Hotel Provider"
              : "Add Hotel Provider"}
          </h2>
          <button
            className="h-auto bg-transparent text-textColor text-xl"
            onClick={() =>
              setUpserHotelProviderModel({
                isOpen: false,
                isEdit: false,
              })
            }
          >
            <MdClose />
          </button>
        </div>
        <div className="p-4">
          <form action="" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="">Provider Name *</label>
              <input
                type="text"
                placeholder="Ex: Hotel Beds"
                name="name"
                value={data.name || ""}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mt-2">
              <label htmlFor="">Email *</label>
              <input
                type="email"
                value={data.email || ""}
                placeholder="Ex: example@gmail.com"
                name="email"
                onChange={handleChange}
                required
              />
            </div>
            <div className="mt-2">
              <label htmlFor="">Address *</label>
              <input
                type="text"
                name="address"
                value={data?.address || ""}
                onChange={handleChange}
                placeholder="Enter Address"
                required
                // disabled={!isEditPermission}
              />
            </div>
            <div className="mt-2">
              <label htmlFor="">Website</label>
              <input
                type="text"
                name="website"
                value={data?.website || ""}
                onChange={handleChange}
                placeholder="Ex: https://provider-name.com"
              />
            </div>
            <div className="mt-2">
              <label htmlFor="">County *</label>
              <SelectDropdown
                data={countries}
                valueName={"_id"}
                displayName={"countryName"}
                placeholder="Select Country"
                selectedData={data.country || ""}
                setSelectedData={(val) => {
                  changeData("country", val);
                }}
                required
              />
            </div>
            <div className="mt-2">
              <label htmlFor="">Phone Number *</label>
              <div className="flex items-center gap-[10px]">
                <input
                  type="text"
                  disabled
                  value={
                    data.country && countries?.length > 0
                      ? countries.find((item) => item?._id === data.country)
                          ?.phonecode
                      : "+0"
                  }
                  className="w-[70px] text-center"
                />
                <input
                  type="number"
                  placeholder="Enter Phone Number"
                  name="phoneNumber"
                  value={data.phoneNumber || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="flex">
              <div>
                <div className="mt-2 flex items-center justify-start">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={data.isActive}
                    onChange={handleChange}
                    className="w-10"
                  />
                  <label htmlFor="">IsActive</label>
                </div>
                <div className="mt-2 flex items-center justify-start">
                  <input
                    type="checkbox"
                    name="configurations.hasRoomTypeAvailable"
                    checked={data.configurations.hasRoomTypeAvailable}
                    onChange={handleChange}
                    className="w-10"
                  />
                  <label htmlFor="">IsRoomTypeAvailable</label>
                </div>
              </div>
              <div>
                <div className="mt-2 flex items-center justify-start">
                  <input
                    type="checkbox"
                    name="configurations.genderRequired"
                    checked={data.configurations.genderRequired}
                    onChange={handleChange}
                    className="w-10"
                  />
                  <label htmlFor="">Gender Required</label>
                </div>
                <div className="mt-2 flex items-center justify-start">
                  <input
                    type="checkbox"
                    name="configurations.ageRequired"
                    checked={data.configurations.ageRequired}
                    onChange={handleChange}
                    className="w-10"
                  />
                  <label htmlFor="">Age Required</label>
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-start">
              <input
                type="checkbox"
                name="configurations.allGuestDetailsRequired"
                checked={data.configurations.allGuestDetailsRequired}
                onChange={handleChange}
                className="w-10"
              />
              <label htmlFor="">All Guests Required</label>
            </div>
            {error && (
              <span className="text-sm block text-red-500 mt-2">{error}</span>
            )}
            <div className="mt-4 flex items-center justify-end gap-[12px]">
              <button
                className="bg-slate-300 text-textColor px-[15px]"
                type="button"
                onClick={() =>
                  setUpserHotelProviderModel({
                    isOpen: false,
                    isEdit: false,
                  })
                }
              >
                Cancel
              </button>
              <button className="w-[190px]">
                {isLoading ? (
                  <BtnLoader />
                ) : upserHotelProviderModel?.isEdit ? (
                  "Update Hotel Provider"
                ) : (
                  "Add Hotel Provider"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
