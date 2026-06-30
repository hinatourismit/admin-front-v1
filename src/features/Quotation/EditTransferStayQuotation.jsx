import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { IoIosAddCircle, IoIosRemoveCircle, IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { BsArrowRightSquareFill } from "react-icons/bs";

import {
    addNewMultiHotel,
    removeHotel,
    removeMultiHotel,
    handleTransferCheckChange,
    handleTransferCountChange,
    handleTransferInitalData,
    setVehicleCountEdit,
    handleTransferInitalCount,
    handleIsAddTransferDataChange,
    handleTransferVehiclePriceChange,
} from "../../redux/slices/quotationSlice";
import axios from "../../axios";
import { BtnLoader, Loader } from "../../components";

export default function EditTransferStayQuotation({
    transferIndex,
    stayIndex,
    transfer,
    stay,
    type,
    // isReload,
    // setIsReload,
}) {
    const [isReload, setIsReload] = useState(false);
    const [data, setData] = useState({
        transferFrom: stay.transferFrom,
        transferFromName: stay.transferFromName,
        transferTo: stay.transferTo,
        transferToName: stay.transferToName,
        transferType: stay.transferType,
        isCustomPrice: stay.isCustomPrice ?? false,
        vehicleType: [],
        isAddTransfer: stay?.isAddTransfer || false,
        transferArrivalTerminalCode: stay?.transferArrivalTerminalCode || "",
        transferArrivalTerminalName: stay?.transferArrivalTerminalName || "",
        transferDepartureTerminalCode:
            stay?.transferDepartureTerminalCode || "",
        transferDepartureTerminalName:
            stay?.transferDepartureTerminalName || "",
    });
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const [isCustomPrice, setIsCustomPrice] = useState(
        stay.isCustomPrice ?? false,
    );

    const [isLoading, setIsLoading] = useState(false);
    const [vehicles, setVehicles] = useState([]);
    const {
        noOfChildren,
        noOfAdults,
        arrivalAirportName,
        departureAirportName,
        transferQuotation,
        arrivalAirport,
        departureAirport,
        transfers,
    } = useSelector((state) => state.quotations);

    const { jwtToken } = useSelector((state) => state.admin);
    const onChangeHandler = ({ name, value }) => {
        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const [errorStatus, setErrorStatus] = useState(false);
    const fetchvehicles = async (isCustomPrice) => {
        try {
            setErrorStatus(false);
            setIsLoading(true);
            setError("");

            const response = await axios.post(
                "/quotations/inital/transfer",
                {
                    transferFrom: data.transferFrom,
                    transferTo: data.transferTo,
                    transferType: data.transferType,
                    noOfPax: noOfAdults + noOfChildren,
                    isCustomPrice: isCustomPrice ?? data.isCustomPrice,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setVehicles(response?.data);
            // console.log("isReload ", isReload);

            if (isReload === true) {
                dispatch(
                    handleTransferInitalCount({
                        transferIndex,
                        stayIndex,
                        vehicles: response?.data,
                        isCustomPrice: isCustomPrice ?? data.isCustomPrice,
                    }),
                );
            }

            setIsLoading(false);
        } catch (err) {
            setIsLoading(false);
            setError(
                err?.response?.data?.error ||
                    "Something went wrong! try again..",
            );
            console.log(err, "error");
            setVehicles([]);
            setErrorStatus(true);
        }
    };

    useEffect(() => {
        fetchvehicles(isCustomPrice);
    }, [isReload, isCustomPrice]);

    // useEffect(() => {
    //     setError("");
    //     const fetchData = async () => {
    //         setData((prev) => ({
    //             ...prev,
    //             transferFrom: "",
    //             transferFromName: "",
    //             transferTo: "",
    //             transferToName: "",
    //             transferType: "",
    //             vehicleType: [],
    //         }));

    //         await handleDataChange();
    //         // setVehicles([]);

    //         // await fetchvehicles();
    //     };

    //     // fetchData();
    // }, [arrivalAirport, departureAirport, data, resultArray]);

    return data.transferFromName && data.transferToName ? (
        <div className="mb-10">
            <div className="bg-stone-200/50 border-dashed border">
                <div className="px-2 py-4">
                    <h2 className="text-[16px] font-[500]">
                        Transfer {stayIndex + 1}
                    </h2>
                </div>
                <div className="flex w-full ">
                    <div className="bg-stone-200/40 w-full px-2 py-10 border-dashed border flex justify-between  gap-4 items-center">
                        <p className="text-[14px] w-1/4 font-[500]">
                            {data?.transferFromName}
                            {data?.transferArrivalTerminalName
                                ? data?.transferArrivalTerminalName
                                : ""}
                        </p>
                        <div className="flex items-center w-1/4  justify-center">
                            <BsArrowRightSquareFill className="w-6 h-6" />
                        </div>
                        <p className="text-[14px] font-[500] text-left w-1/4 flex items-center justify-center">
                            {data?.transferToName}
                            {data?.transferDepartureTerminalName
                                ? data?.transferDepartureTerminalName
                                : ""}
                        </p>
                        {stay.isAddTransfer ? (
                            <>
                                <div className="gap-[5px] w-1/4 flex justify-center items-center">
                                    <button
                                        className="w-[120px] text-white p-2 "
                                        onClick={(e) => {
                                            dispatch(
                                                handleIsAddTransferDataChange({
                                                    data: data,
                                                    value: false,
                                                    stayIndex: transferIndex,
                                                }),
                                            );

                                            // setIsReload(true);
                                        }}
                                    >
                                        <div className="flex justify-evenly items-center ">
                                            <IoIosRemoveCircle className="text-white font-[500]" />
                                            <span>Remove </span>
                                        </div>
                                    </button>{" "}
                                </div>
                            </>
                        ) : (
                            <>
                                {" "}
                                <div className="gap-[10px] w-1/4  flex justify-center items-center">
                                    <button
                                        className="w-[150px] text-white p-2 "
                                        onClick={(e) => {
                                            dispatch(
                                                handleIsAddTransferDataChange({
                                                    data: data,
                                                    value: true,
                                                    stayIndex: transferIndex,
                                                }),
                                            );
                                            setIsReload(true);
                                            fetchvehicles();

                                            // setIsReload(true);
                                        }}
                                    >
                                        <div className="flex justify-evenly items-center ">
                                            <IoIosAddCircle className="text-white font-[500]" />
                                            <span>Add Transfer</span>
                                        </div>
                                    </button>{" "}
                                </div>
                            </>
                        )}
                    </div>
                </div>
                <div className="flex items-center justify-center bg-stone-200/40">
                    {isLoading && <Loader />}
                </div>
                {stay?.isAddTransfer && (
                    <div
                        className="w-full flex justify-center items-center bg-stone-200/40 "
                        // onClick={fetchvehicles}
                    >
                        <div className="grid grid-cols-5 items-top gap-[20px] p-4 ">
                            {vehicles.length > 0
                                ? vehicles.map((veh) => {
                                      return (
                                          <>
                                              {" "}
                                              <div>
                                                  <div className="flex  w-full gap-[10px]">
                                                      <div className="flex justify-center items-center gap-[10px]">
                                                          <input
                                                              type="checkbox"
                                                              className="w-[16px] h-[16px]"
                                                              // checked={data.vehicleType.find(
                                                              //     (vh) =>
                                                              //         vh.vehicle ===
                                                              //         veh
                                                              //             .vehicle
                                                              //             ._id
                                                              // )}
                                                              checked={
                                                                  transferQuotation?.transfers
                                                                      ?.find(
                                                                          (
                                                                              tf,
                                                                          ) =>
                                                                              tf?.stayNo ===
                                                                              transferIndex +
                                                                                  1,
                                                                      )
                                                                      ?.stays?.find(
                                                                          (
                                                                              stay,
                                                                          ) =>
                                                                              stay?.transferFrom.toString() ===
                                                                                  data?.transferFrom.toString() &&
                                                                              stay?.transferTo.toString() ===
                                                                                  data?.transferTo.toString(),
                                                                      )
                                                                      ?.vehicleTypes?.find(
                                                                          (
                                                                              vt,
                                                                          ) =>
                                                                              vt?.vehicle?.toString() ===
                                                                              veh?.vehicle?._id.toString(),
                                                                      ) !==
                                                                      undefined ||
                                                                  false
                                                              }
                                                              onChange={(e) => {
                                                                  // onHandleChangeVehicleType(
                                                                  //     veh
                                                                  //         .vehicle
                                                                  //         ._id
                                                                  // );

                                                                  dispatch(
                                                                      handleTransferCheckChange(
                                                                          {
                                                                              data: data,
                                                                              veh: veh,
                                                                              stayIndex:
                                                                                  transferIndex,
                                                                          },
                                                                      ),
                                                                  );
                                                              }}
                                                          />
                                                          <label
                                                              htmlFor=""
                                                              className="w-[100%] max-w-[180px]"
                                                          >
                                                              {veh.vehicle.name}
                                                          </label>
                                                      </div>{" "}
                                                  </div>
                                                  {transferQuotation?.transfers
                                                      ?.find(
                                                          (tf) =>
                                                              tf?.stayNo ===
                                                              transferIndex + 1,
                                                      )
                                                      ?.stays.find(
                                                          (stay) =>
                                                              stay?.transferFrom ===
                                                                  data?.transferFrom &&
                                                              stay?.transferTo ===
                                                                  data?.transferTo,
                                                      )
                                                      ?.vehicleTypes?.find(
                                                          (vt) =>
                                                              vt?.vehicle ===
                                                              veh?.vehicle._id,
                                                      ) ? (
                                                      <div>
                                                          <select
                                                              name="count"
                                                              value={
                                                                  transferQuotation.transfers
                                                                      ?.find(
                                                                          (
                                                                              tf,
                                                                          ) =>
                                                                              tf?.stayNo ===
                                                                              transferIndex +
                                                                                  1,
                                                                      )
                                                                      ?.stays?.find(
                                                                          (
                                                                              stay,
                                                                          ) =>
                                                                              stay?.transferFrom ===
                                                                                  data?.transferFrom &&
                                                                              stay?.transferTo ===
                                                                                  data?.transferTo,
                                                                      )
                                                                      .vehicleTypes?.find(
                                                                          (
                                                                              vt,
                                                                          ) =>
                                                                              vt?.vehicle ===
                                                                              veh
                                                                                  ?.vehicle
                                                                                  ?._id,
                                                                      ).count ||
                                                                  ""
                                                              }
                                                              onChange={(e) => {
                                                                  // onHandleCountChange(
                                                                  //     {
                                                                  //         vehicleId:
                                                                  //             veh
                                                                  //                 .vehicle
                                                                  //                 ._id,
                                                                  //         count: e
                                                                  //             .target
                                                                  //             .value,
                                                                  //     }
                                                                  // );

                                                                  dispatch(
                                                                      handleTransferCountChange(
                                                                          {
                                                                              data: data,
                                                                              veh: veh,
                                                                              stayIndex:
                                                                                  transferIndex,
                                                                              count: e
                                                                                  .target
                                                                                  .value,
                                                                          },
                                                                      ),
                                                                  );
                                                              }}
                                                              id=""
                                                              required
                                                          >
                                                              {Array.from(
                                                                  {
                                                                      length: 10,
                                                                  },
                                                                  (
                                                                      _,
                                                                      index,
                                                                  ) => (
                                                                      <option
                                                                          key={
                                                                              index
                                                                          }
                                                                          value={
                                                                              index +
                                                                              1
                                                                          }
                                                                      >
                                                                          {index +
                                                                              1}
                                                                      </option>
                                                                  ),
                                                              )}
                                                          </select>
                                                          {isCustomPrice && (
                                                              <input
                                                                  type="text"
                                                                  className="mt-1"
                                                                  value={
                                                                      transferQuotation.transfers
                                                                          ?.find(
                                                                              (
                                                                                  tf,
                                                                              ) =>
                                                                                  tf?.stayNo ===
                                                                                  transferIndex +
                                                                                      1,
                                                                          )
                                                                          ?.stays?.find(
                                                                              (
                                                                                  stay,
                                                                              ) =>
                                                                                  stay?.transferFrom ===
                                                                                      data?.transferFrom &&
                                                                                  stay?.transferTo ===
                                                                                      data?.transferTo,
                                                                          )
                                                                          .vehicleTypes?.find(
                                                                              (
                                                                                  vt,
                                                                              ) =>
                                                                                  vt?.vehicle ===
                                                                                  veh
                                                                                      ?.vehicle
                                                                                      ?._id,
                                                                          )
                                                                          .price ||
                                                                      ""
                                                                  }
                                                                  onChange={(
                                                                      e,
                                                                  ) =>
                                                                      dispatch(
                                                                          handleTransferVehiclePriceChange(
                                                                              {
                                                                                  data: data,
                                                                                  veh: veh,
                                                                                  stayIndex:
                                                                                      transferIndex,
                                                                                  price: Number(
                                                                                      e
                                                                                          .target
                                                                                          .value,
                                                                                  ),
                                                                              },
                                                                          ),
                                                                      )
                                                                  }
                                                              />
                                                          )}
                                                      </div>
                                                  ) : (
                                                      ""
                                                  )}
                                              </div>
                                          </>
                                      );
                                  })
                                : error && (
                                      <div className="col-span-5">
                                          <div className="text-sm text-red-500 mb-4 text-center">
                                              {error}
                                          </div>
                                      </div>
                                  )}
                            {!isLoading && (
                                <div className="col-span-6 flex items-center gap-3">
                                    {/* Toggle */}
                                    <button
                                        type="button"
                                        disabled={isLoading}
                                        onClick={() => {
                                            setIsReload(true);
                                            setIsCustomPrice(!isCustomPrice)
                                        }}
                                        className={`w-8 h-5 flex items-center rounded-full p-0.5 transition duration-300
                                        ${isCustomPrice ? "bg-orange-500" : "bg-gray-300"}
                                        ${isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                                        `}
                                    >
                                        <div
                                        className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition duration-300
                                            ${isCustomPrice ? "translate-x-3" : "translate-x-0"}
                                        `}
                                        />
                                    </button>

                                    {/* Label */}
                                    <label
                                        className={`m-0 text-sm font-medium cursor-pointer ${
                                        isCustomPrice ? "text-orange-600" : "text-gray-700"
                                        }`}
                                        onClick={(e) => {
                                            setIsReload(true);
                                            setIsCustomPrice(!isCustomPrice)
                                        }}                                    >
                                        Use Custom Price
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    ) : (
        ""
    );
}
