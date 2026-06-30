import React, { useEffect, useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { formatDate } from "../../../utils";
import { BsClipboardPlus } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import StayMultiHotelForm from "./StayMultiHotelForm";
import HotelSearchModal from "./HotelSearchModal";
import { BtnLoader } from "../../../components";
import axios from "../../../axios";
import { useSelector } from "react-redux";
import { toast } from "../../../utils/toast";

const SingleHotelForm = ({
    stay,
    stayIndex,
    checkInDate,
    checkOutDate,
    hotelQt,
    setHotelQt,
    noOfAdults,
    noOfChildren,
    childrenAges,
    isTourismFeeIncluded,
    setParentModalClose,
    amendmentId,
    quotationId,
    item,
    setAction,
    action,
    setQuotation,
    hotelIndex,
    setReloadQtnCostings,
}) => {
    const [isModal, setIsModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [occupancy, setOccupancy] = useState({});
    const [costError, setCostSerror] = useState(false);
    const [error, setError] = useState("");
    const wrapperRef = useRef();
    const [hotels, setHotels] = useState([]);

    useEffect(() => {
        item && setHotels([item]);
    }, [item]);

    const isAlreadyBooked = false;
    const { jwtToken } = useSelector((state) => state.admin);

    const [isSubmitLoading, setIsSubmitLoading] = useState(false);

    const handleSubmit = async () => {
        try {
            setError("");
            setIsSubmitLoading(true);
            if (action === "add") {
                await axios.post(
                    `/quotations/costing/add/hotel`,
                    {
                        quotationId,
                        amendmentId,
                        hotelQtEntry: hotels[0],
                        hotelQtId: hotelQt._id,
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
                await axios.post(
                    `/quotations/costing/update/hotel/${item?._id}`,
                    {
                        quotationId,
                        amendmentId,
                        hotelQtEntry: item,
                        hotelQtId: hotelQt._id,
                    },
                    {
                        headers: { Authorization: `Bearer ${jwtToken}` },
                    }
                );
            } else if (action === "remove") {
                await axios.post(
                    `/quotations/costing/remove/hotel/${item?._id}`,
                    {
                        quotationId,
                        amendmentId,
                        hotelQtEntry: item,
                        hotelQtId: hotelQt._id,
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
            toast.success(`Hotel costing ${action}ed successfully`);
            setAction((prev) => ({
                ...prev,
                hotel: "",
            })); // window.location.reload();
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
                        <span className="capitalize">{action} Hotel Rates</span>
                    </p>
                    <button
                        onClick={() => setParentModalClose()}
                        className="h-auto bg-transparent text-textColor text-xl"
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="border border-dashed p-5 mt-4 flex-1 overflow-y-auto bg-[#f9f9f9]">
                    <div className="mb-7 flex items-center justify-between gap-[10px]">
                        <h2 className="text-[15px] font-[500]">
                            Stay {stayIndex + 1}
                        </h2>
                    </div>
                    <div className="">
                        {hotels?.map((hotel) => (
                            <StayMultiHotelForm
                                key={hotel.hotelId + hotelIndex}
                                stay={stay}
                                hotelIndex={hotelIndex}
                                hotel={hotel}
                                stayIndex={stayIndex}
                                setIsModal={setIsModal}
                                setIsEdit={setIsEdit}
                                isEdit={isEdit}
                                isModal={isModal}
                                occupancy={occupancy}
                                hotelQt={hotelQt}
                                setHotelQt={setHotelQt}
                                hotels={stay?.hotels}
                                noOfAdults={noOfAdults}
                                noOfChildren={noOfChildren}
                                childrenAges={childrenAges}
                                isTourismFeeIncluded={isTourismFeeIncluded}
                                checkInDate={checkInDate}
                                checkOutDate={checkOutDate}
                                action={action}
                                setHotels={setHotels}
                            />
                        ))}
                        {formatDate(
                            new Date(
                                stay?.hotels[
                                    stay?.hotels?.length - 1
                                ]?.checkOutDate
                            )
                        ) === formatDate(new Date(checkOutDate))
                            ? ""
                            : action === "add" &&
                              !hotels.length && (
                                  <div className=" h-[180px] border-dashed border p-5 bg-stone-200">
                                      <div className=" h-full w-full  ">
                                          <div
                                              className="h-full w-full border border-dashed bg-stone-100 "
                                              onClick={() => {
                                                  setIsModal(true);
                                                  setIsEdit(false);
                                                  // dispatch(addNewMultiHotel(stayIndex));
                                                  // dispatch(
                                                  //     clearTransferDetails({ name: "transfers" })
                                                  // );
                                                  // dispatch(handleTransferClear());
                                              }}
                                          >
                                              <div className=" flex h-full flex-col items-center justify-center text-blue-500 hover:text-blue-300 ">
                                                  <p className="text-4xl">
                                                      <BsClipboardPlus />
                                                  </p>
                                                  <p className="text-[15px] pt-2 text-gray-700">
                                                      Add hotel
                                                  </p>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              )}
                        {costError && (
                            <div
                                className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                                role="alert"
                            >
                                <strong className="font-bold">Alert!</strong>
                                <span className="block sm:inline text-[15px] ">
                                    {" "}
                                    Cost is missing in{" "}
                                    {Object.keys(occupancy).map((key) => {
                                        if (occupancy[key].error === true) {
                                            return (
                                                <span className="pl-1">
                                                    {key}
                                                </span>
                                            );
                                        }
                                    })}
                                </span>
                                {/* <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
                            <svg
                                className="fill-current h-6 w-6 text-red-500"
                                role="button"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                            >
                                <title>Close</title>
                                <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
                            </svg>
                        </span> */}
                            </div>
                        )}
                    </div>
                    {isModal && !isEdit ? (
                        isAlreadyBooked ? (
                            // <HotelAlreadyAvailableSearchModal
                            //     stay={stay}
                            //     stayIndex={stayIndex}
                            //     setIsModal={setIsModal}
                            //     edit={false}
                            //     setIsEdit={setIsEdit}
                            // />
                            <></>
                        ) : (
                            <HotelSearchModal
                                stayIndex={stayIndex}
                                setIsModal={setIsModal}
                                edit={false}
                                setIsEdit={setIsEdit}
                                setHotelQt={setHotelQt}
                                noOfAdults={noOfAdults}
                                noOfChildren={noOfChildren}
                                childrenAges={childrenAges}
                                isTourismFeeIncluded={isTourismFeeIncluded}
                                action={action}
                                setHotels={setHotels}
                                checkInDate={checkInDate}
                                checkOutDate={checkOutDate}
                                hotelQt={hotelQt}
                            />
                            // <HotelSearchModalV2
                            //     stayIndex={stayIndex}
                            //     setIsModal={setIsModal}
                            // />
                        )
                    ) : (
                        ""
                    )}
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

export default SingleHotelForm;
