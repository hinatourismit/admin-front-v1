import { useEffect, useRef, useState } from "react";
import { BtnLoader, PageLoader } from "../../components";
import axios from "../../axios";
import { formatDate, hasPermission, priceConversion } from "../../utils";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useHandleClickOutside } from "../../hooks";
import { MdClose, MdPassword } from "react-icons/md";
import { RxDotFilled } from "react-icons/rx";
import { ImLocation2 } from "react-icons/im";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const HotelBooking = () => {
    const [isLoading, setIsLoading] = useState({ view: false, book: false });
    const [hotels, setHotels] = useState([]);
    const [resellers, setResellers] = useState([]);
    const [filters, setFilters] = useState({
        checkinDate: "",
        checkoutDate: "",
    });
    const [selectedHotel, setSelectedHotel] = useState({});
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedReseller, setSelectedReseller] = useState({});
    const [searchResellerTerm, setSearchResellerTerm] = useState("");

    const { jwtToken } = useSelector((state) => state.admin);
    const { countries, selectedCurrency } = useSelector(
        (state) => state.general
    );

    const [hotelWithAvailableRooms, setHotelWithAvailableRooms] = useState({});

    const [expireTime, setExpireTime] = useState("");
    const [isExpired, setIsExpired] = useState(false);
    const [selectedRate, setSelectedRate] = useState(null);
    const [selectedRoomType, setSelectedRoomType] = useState(null);
    const [singleRateModalOpen, setSingleRateModalOpen] = useState(false);
    const [otherInfos, setOtherInfos] = useState({});
    const [error, setError] = useState("");
    const [currentState, setCurrentState] = useState("view");

    const fetchHotelAvailability = async (isForBooking) => {
        setError("");
        setSelectedRate(null);
        setSelectedRoomType(null);
        setIsLoading(
            isForBooking
                ? { ...isLoading, book: true }
                : { ...isLoading, view: true }
        );
        try {
            const response = await axios.post(
                `/hotels/availabilities/single/search`,
                {
                    fromDate: filters.checkinDate,
                    toDate: filters.checkoutDate,
                    rooms: hotelInitialState.rows,
                    nationality: country,
                    hotelId: selectedHotel._id,
                    priceType: priceType,
                    resellerId: selectedReseller?._id,
                    isForBooking,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            setHotelWithAvailableRooms({
                hotel: response?.data?.hotel,
                rooms: response?.data?.rooms,
                roomPaxes: response?.data?.roomPaxes,
                noOfNights: response?.data?.noOfNights,
            });

            setOtherInfos({
                roomPaxes: response?.data?.roomPaxes,
                fromDate: response?.data?.fromDate,
                toDate: response?.data?.toDate,
                noOfNights: response?.data?.noOfNights,
                isForBooking: response?.data?.isForBooking,
                searchId: response?.data?.searchId,
                resellerId: response?.data?.resellerId,
            });

            const t = new Date();
            t.setSeconds(response?.data?.expiresIn || 1000);
            setExpireTime(t);
        } catch (err) {
            setHotelWithAvailableRooms({});
            setOtherInfos({});
            setError(err?.response?.data?.error);
        } finally {
            setIsLoading({ book: false, view: false });
        }
    };

    // const isEditPermission = hasPermission({
    //     roles: admin?.roles,
    //     name: "hotel-booking-demo",
    //     permission: "update",
    // });

    const [hotelInitialState, setHotelInitialState] = useState({
        rows: [
            {
                noOfAdults: 1,
                noOfChildren: 0,
                childrenAges: [],
            },
        ],
        numOfRooms: 1,
    });
    const [noOfNights, setNoOfNights] = useState(1);
    const [country, setCountry] = useState("AE");
    const [starCategory, setStarCategory] = useState("");
    const [priceType, setPriceType] = useState("static");

    const handleChange = (e) => {
        setFilters((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const fetchHotels = async () => {
        try {
            const response = await axios.get(
                `/hotels/availabilities/search/suggestions?search=${searchTerm}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setHotels(response.data.hotels);
        } catch (error) {
            console.error("Error fetching search results:", error);
        }
    };

    const fetchResellers = async () => {
        try {
            const response = await axios.get(
                `/resellers/all?role=reseller&skip=0&limit=5&searchQuery=${searchResellerTerm}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );
            setResellers(response.data.resellers);
        } catch (error) {
            console.error("Error fetching search results:", error);
        }
    };

    useEffect(() => {
        if (searchTerm) {
            const getData = setTimeout(fetchHotels, 1000);
            return () => clearTimeout(getData);
        }
    }, [searchTerm]);

    useEffect(() => {
        if (searchResellerTerm) {
            const getData = setTimeout(fetchResellers, 1000);
            return () => clearTimeout(getData);
        }
    }, [searchResellerTerm]);

    const addHandleNewRow = (payload) => {
        let rows = [...hotelInitialState.rows];
        let numOfRooms = hotelInitialState.numOfRooms;
        let array = [];
        for (let i = 0; i < payload; i++) {
            if (rows[i]) {
                array[i] = rows[i];
            } else {
                array[i] = {
                    noOfAdults: 1,
                    noOfChildren: 0,
                    childrenAges: [],
                };
            }
        }
        rows = array;
        numOfRooms = rows.length;

        setHotelInitialState((prev) => ({
            ...prev,
            rows,
            numOfRooms,
        }));
    };

    const handleOnAdultChange = (index, name, value) => {
        const rows = [...hotelInitialState.rows];
        rows[index][name] = value;
        rows[index].childrenAges = rows[index].childrenAges?.slice(
            0,
            rows[index]?.noOfChildren
        );

        setHotelInitialState((prev) => {
            return {
                ...prev,
                rows,
            };
        });
    };

    const handleOnAgeChange = (index, i, value) => {
        const rows = [...hotelInitialState.rows];

        rows[index].childrenAges[i] = value;

        setHotelInitialState((prev) => {
            return {
                ...prev,
                rows,
            };
        });
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">Booking</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/hotels" className="text-textColor">
                        Hotels
                    </Link>
                    <span>{">"} </span>
                    <span>Booking</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm">
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        <h1 className="font-medium">Hotel Booking</h1>
                        {selectedRate?.rateKey && (
                            <div className="flex justify-between items-center gap-2">
                                {singleRateModalOpen && (
                                    <button
                                        className="w-8 flex justify-center items-center"
                                        onClick={() =>
                                            setSingleRateModalOpen(false)
                                        }
                                        disabled={!singleRateModalOpen}
                                    >
                                        <FiChevronLeft />
                                    </button>
                                )}
                                {!singleRateModalOpen && (
                                    <button
                                        className="w-8 flex justify-center items-center"
                                        onClick={() =>
                                            setSingleRateModalOpen(true)
                                        }
                                        disabled={singleRateModalOpen}
                                    >
                                        <FiChevronRight />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {!singleRateModalOpen ? (
                        <div>
                            <div className="p-4 grid grid-cols-12 gap-3">
                                <div className="col-span-3">
                                    <label htmlFor="" className="font-[600]">
                                        Hotel Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search here..."
                                            name="searchInput"
                                            value={searchTerm}
                                            onChange={(e) => {
                                                setSelectedHotel({});
                                                setSearchTerm(e.target.value);
                                            }}
                                        />
                                        <div className="absolute top-[100%] left-0 right-0 bg-white shadow-lg rounded z-10 text-[14px]">
                                            {hotels.length > 0 &&
                                                !selectedHotel?._id && (
                                                    <div className="max-h-[300px] overflow-y-auto">
                                                        {hotels?.map(
                                                            (item, index) => {
                                                                return (
                                                                    <div
                                                                        key={
                                                                            index
                                                                        }
                                                                        onClick={() => {
                                                                            setSelectedHotel(
                                                                                item
                                                                            );
                                                                            setSearchTerm(
                                                                                item?.hotelName
                                                                            );
                                                                        }}
                                                                        className="px-3 hover:bg-blue-500 hover:text-white capitalize py-1 cursor-pointer"
                                                                    >
                                                                        {
                                                                            item?.hotelName
                                                                        }
                                                                    </div>
                                                                );
                                                            }
                                                        )}
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-3">
                                    <label htmlFor="" className="font-[600]">
                                        Reseller
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search here..."
                                            name="searchInput"
                                            value={searchResellerTerm}
                                            onChange={(e) => {
                                                setSelectedReseller({});
                                                setSearchResellerTerm(
                                                    e.target.value
                                                );
                                            }}
                                        />
                                        <div className="absolute top-[100%] left-0 right-0 bg-white shadow-lg rounded z-10 text-[14px]">
                                            {resellers.length > 0 &&
                                                !selectedReseller._id && (
                                                    <div className="max-h-[300px] overflow-y-auto">
                                                        {resellers?.map(
                                                            (item, index) => {
                                                                return (
                                                                    <div
                                                                        key={
                                                                            index
                                                                        }
                                                                        onClick={() => {
                                                                            setSelectedReseller(
                                                                                item
                                                                            );
                                                                            setSearchResellerTerm(
                                                                                item?.email
                                                                            );
                                                                        }}
                                                                        className="px-3 hover:bg-blue-500 hover:text-white capitalize py-1 cursor-pointer"
                                                                    >
                                                                        {
                                                                            item?.email
                                                                        }
                                                                    </div>
                                                                );
                                                            }
                                                        )}
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-2">
                                    <label htmlFor="" className="font-[600]">
                                        Check-in Date
                                    </label>
                                    <input
                                        type="date"
                                        value={filters.checkinDate}
                                        name="checkinDate"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label htmlFor="" className="font-[600]">
                                        Check-Out Date
                                    </label>
                                    <input
                                        type="date"
                                        value={filters.checkoutDate}
                                        name="checkoutDate"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-span-1 flex items-end">
                                    <button
                                        className="px-3 w-full"
                                        disabled={
                                            !selectedHotel?._id ||
                                            !selectedReseller?._id ||
                                            !filters.checkinDate ||
                                            !filters.checkoutDate ||
                                            !noOfNights ||
                                            !priceType ||
                                            !country ||
                                            !hotelInitialState.rows.length ||
                                            isLoading.book
                                        }
                                        onClick={() => {
                                            fetchHotelAvailability(false);
                                            setCurrentState("view");
                                        }}
                                    >
                                        {isLoading.view ? (
                                            <BtnLoader />
                                        ) : (
                                            "View"
                                        )}
                                    </button>
                                </div>
                                <div className="col-span-1 flex items-end">
                                    <button
                                        className="px-3 w-full"
                                        disabled={
                                            !selectedHotel?._id ||
                                            !selectedReseller?._id ||
                                            !filters.checkinDate ||
                                            !filters.checkoutDate ||
                                            !noOfNights ||
                                            !priceType ||
                                            !country ||
                                            !hotelInitialState.rows.length ||
                                            isLoading.view
                                        }
                                        onClick={() => {
                                            fetchHotelAvailability(true);
                                            setCurrentState("book");
                                        }}
                                    >
                                        {isLoading.book ? (
                                            <BtnLoader />
                                        ) : (
                                            "Book"
                                        )}
                                    </button>
                                </div>
                            </div>
                            <div className="px-4 grid grid-cols-12 gap-4">
                                <div className="col-span-1">
                                    <div className="">
                                        <span className="bottom-full flex justify-start text-xs font-semibold text-gray-400 rounded pb-1">
                                            Nights
                                        </span>
                                        <div className="relative w-24 hover:border-blue-500 focus-within:border-green-500 rounded-lg">
                                            <div className="w-full h-8 ">
                                                <select
                                                    value={noOfNights}
                                                    onChange={(e) => {
                                                        setNoOfNights(
                                                            e.target.value
                                                        );
                                                    }}
                                                    className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] "
                                                >
                                                    {Array.from({
                                                        length: 90,
                                                    }).map((_, index) => (
                                                        <option
                                                            key={index}
                                                            value={index + 1}
                                                        >
                                                            {index + 1}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-2">
                                    <div className="">
                                        <p className="text-gray-400 font-[500] text-xs pb-1">
                                            Nationality
                                        </p>
                                        <select
                                            onChange={(e) =>
                                                setCountry(e.target.value)
                                            }
                                            value={country}
                                            className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] capitalize"
                                        >
                                            <option
                                                value={""}
                                                className="text-grayColor"
                                            >
                                                Choose country
                                            </option>
                                            {countries?.map(
                                                (country, index) => (
                                                    <option
                                                        key={index}
                                                        value={country?.isocode}
                                                        className="capitalize"
                                                    >
                                                        {country?.countryName}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>
                                </div>
                                <div className="col-span-1">
                                    <div className="">
                                        <p className="text-gray-400 font-[500] text-xs pb-1">
                                            Star Category
                                        </p>
                                        <select
                                            onChange={(e) =>
                                                setStarCategory(e.target.value)
                                            }
                                            value={starCategory}
                                            className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] "
                                        >
                                            <option
                                                value={""}
                                                className="text-grayColor"
                                            >
                                                Choose Category
                                            </option>
                                            <option
                                                value="1"
                                                className="capitalize"
                                            >
                                                1 Star
                                            </option>
                                            <option
                                                value="2"
                                                className="capitalize"
                                            >
                                                2 Star
                                            </option>
                                            <option
                                                value="3"
                                                className="capitalize"
                                            >
                                                3 Star
                                            </option>
                                            <option
                                                value="4"
                                                className="capitalize"
                                            >
                                                4 Star
                                            </option>
                                            <option
                                                value="5"
                                                className="capitalize"
                                            >
                                                5 Star
                                            </option>
                                            <option
                                                value="apartment"
                                                className="capitalize"
                                            >
                                                Apartment
                                            </option>
                                            <option
                                                value="hostel"
                                                className="capitalize"
                                            >
                                                Hostel
                                            </option>
                                            <option
                                                value="unrated"
                                                className="capitalize"
                                            >
                                                Unrated
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-span-1">
                                    <div className="relative w-full  px-1   hover:border-blue-500 focus-within:border-green-500 rounded-lg">
                                        <div className="">
                                            <p className="text-gray-400 font-[500] text-xs pb-1">
                                                Price Type
                                            </p>
                                            <select
                                                value={priceType}
                                                onChange={(e) => {
                                                    setPriceType(
                                                        e.target.value
                                                    );
                                                }}
                                                className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] "
                                            >
                                                <option value={"all"}>
                                                    All
                                                </option>
                                                <option
                                                    selected
                                                    value={"static"}
                                                >
                                                    Static
                                                </option>
                                                <option value={"dynamic"}>
                                                    Dynamic
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-7">
                                    {hotelInitialState.rows?.map(
                                        (item, index) => (
                                            <div key={index}>
                                                <div className="flex  gap-1">
                                                    {index === 0 ? (
                                                        <div className="">
                                                            <span className=" bottom-full flex justify-start text-xs font-semibold text-gray-400 rounded  pb-1">
                                                                Rooms
                                                            </span>
                                                            <div className="">
                                                                <select
                                                                    className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] "
                                                                    value={
                                                                        hotelInitialState.numOfRooms
                                                                    }
                                                                    type="rooms"
                                                                    name="numOfRooms"
                                                                    onChange={(
                                                                        e
                                                                    ) => {
                                                                        addHandleNewRow(
                                                                            e
                                                                                .target
                                                                                .value
                                                                        );
                                                                    }}
                                                                >
                                                                    <option
                                                                        value={
                                                                            1
                                                                        }
                                                                    >
                                                                        1
                                                                    </option>
                                                                    <option
                                                                        value={
                                                                            2
                                                                        }
                                                                    >
                                                                        2
                                                                    </option>
                                                                    <option
                                                                        value={
                                                                            3
                                                                        }
                                                                    >
                                                                        3
                                                                    </option>
                                                                    <option
                                                                        value={
                                                                            4
                                                                        }
                                                                    >
                                                                        4
                                                                    </option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="w-14"></div>
                                                    )}
                                                    <div className="">
                                                        <span className=" bottom-full flex justify-start text-xs font-semibold text-gray-400 rounded pb-1">
                                                            Adult
                                                        </span>
                                                        <div className="">
                                                            <select
                                                                className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] "
                                                                value={
                                                                    item?.noOfAdults
                                                                }
                                                                type="number"
                                                                name="noOfAdults"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleOnAdultChange(
                                                                        index,
                                                                        e.target
                                                                            .name,
                                                                        Number(
                                                                            e
                                                                                .target
                                                                                .value
                                                                        )
                                                                    );
                                                                }}
                                                            >
                                                                <option
                                                                    value={1}
                                                                >
                                                                    1
                                                                </option>
                                                                <option
                                                                    value={2}
                                                                >
                                                                    2
                                                                </option>
                                                                <option
                                                                    value={3}
                                                                >
                                                                    3
                                                                </option>
                                                                <option
                                                                    value={4}
                                                                >
                                                                    4
                                                                </option>
                                                                <option
                                                                    value={5}
                                                                >
                                                                    5
                                                                </option>
                                                                <option
                                                                    value={6}
                                                                >
                                                                    6
                                                                </option>
                                                                <option
                                                                    value={7}
                                                                >
                                                                    7
                                                                </option>
                                                                <option
                                                                    value={8}
                                                                >
                                                                    8
                                                                </option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="">
                                                        <span className=" bottom-full flex justify-start text-xs font-semibold text-gray-400 rounded  pb-1">
                                                            Child
                                                        </span>
                                                        <div>
                                                            <select
                                                                className="w-full h-8 rounded text-xs  bg-transparent outline-none font-[300] "
                                                                value={
                                                                    item?.noOfChildren
                                                                }
                                                                type="number"
                                                                name="noOfChildren"
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    handleOnAdultChange(
                                                                        index,
                                                                        e.target
                                                                            .name,
                                                                        Number(
                                                                            e
                                                                                .target
                                                                                .value
                                                                        )
                                                                    );
                                                                    handleOnAgeChange(
                                                                        index,
                                                                        e.target
                                                                            .value -
                                                                            1,
                                                                        0
                                                                    );
                                                                }}
                                                            >
                                                                <option
                                                                    value={0}
                                                                >
                                                                    0
                                                                </option>
                                                                <option
                                                                    value={1}
                                                                >
                                                                    1
                                                                </option>
                                                                <option
                                                                    value={2}
                                                                >
                                                                    2
                                                                </option>
                                                                <option
                                                                    value={3}
                                                                >
                                                                    3
                                                                </option>
                                                                <option
                                                                    value={4}
                                                                >
                                                                    4
                                                                </option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                    {item?.noOfChildren > 0 ? (
                                                        <div className="ml-2">
                                                            <p className="text-left font-[600] text-gray-400 text-xs">
                                                                Age of children
                                                            </p>
                                                            <div className="flex  gap-1">
                                                                {Array.from({
                                                                    length: item?.noOfChildren,
                                                                }).map(
                                                                    (
                                                                        age,
                                                                        i
                                                                    ) => (
                                                                        <div
                                                                            key={
                                                                                i
                                                                            }
                                                                            className="pt-1"
                                                                        >
                                                                            <select
                                                                                name="childrenAges"
                                                                                value={
                                                                                    item
                                                                                        ?.childrenAges[
                                                                                        i
                                                                                    ]
                                                                                }
                                                                                onChange={(
                                                                                    e
                                                                                ) => {
                                                                                    handleOnAgeChange(
                                                                                        index,
                                                                                        i,
                                                                                        e
                                                                                            .target
                                                                                            .value
                                                                                            ? Number(
                                                                                                  e
                                                                                                      .target
                                                                                                      .value
                                                                                              )
                                                                                            : 0
                                                                                    );
                                                                                }}
                                                                                className="w-full h-8 rounded text-xs bg-transparent outline-none font-[300] "
                                                                            >
                                                                                <option
                                                                                    hidden
                                                                                ></option>
                                                                                <option
                                                                                    value={
                                                                                        0
                                                                                    }
                                                                                >
                                                                                    {
                                                                                        "<1"
                                                                                    }
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        1
                                                                                    }
                                                                                >
                                                                                    1
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        2
                                                                                    }
                                                                                >
                                                                                    2
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        3
                                                                                    }
                                                                                >
                                                                                    3
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        4
                                                                                    }
                                                                                >
                                                                                    4
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        5
                                                                                    }
                                                                                >
                                                                                    5
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        6
                                                                                    }
                                                                                >
                                                                                    6
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        7
                                                                                    }
                                                                                >
                                                                                    7
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        8
                                                                                    }
                                                                                >
                                                                                    8
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        9
                                                                                    }
                                                                                >
                                                                                    9
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        10
                                                                                    }
                                                                                >
                                                                                    10
                                                                                </option>
                                                                                <option
                                                                                    value={
                                                                                        11
                                                                                    }
                                                                                >
                                                                                    11
                                                                                </option>
                                                                            </select>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                            <div className="px-4">
                                {error && (
                                    <span className="text-sm block text-red-500 mt-2">
                                        {error}
                                    </span>
                                )}
                            </div>

                            <div className="pl-5 pt-5">
                                <span className="font-medium">ROOM RATES</span>
                                {/* <Timer
        expireTime={expireTime}
        setIsExpired={setIsExpired}
        isLoading={isLoading}
        setHotelWithAvailableRooms={
            setHotelWithAvailableRooms
        }
    /> */}
                            </div>
                            {isLoading.book | isLoading.view ? (
                                <PageLoader />
                            ) : !hotelWithAvailableRooms?.hotel?.hotelName ? (
                                <div className="p-6 flex flex-col items-center">
                                    <span className="text-sm text-grayColor block mt-[6px]">
                                        {isExpired
                                            ? "Oops! The time has been expired! Please search the availability again."
                                            : " Contracts will be displayed here!!!"}
                                    </span>
                                </div>
                            ) : (
                                <div>
                                    <HotelAvailabilityTable
                                        data={hotelWithAvailableRooms}
                                        selectedCurrency={selectedCurrency}
                                        setSelectedRate={setSelectedRate}
                                        setSelectedRoomType={
                                            setSelectedRoomType
                                        }
                                        setSingleRateModalOpen={
                                            setSingleRateModalOpen
                                        }
                                        currentState={currentState}
                                    />
                                </div>
                            )}
                        </div>
                    ) : (
                        <ShowSingleRateDetails
                            selectedRate={selectedRate}
                            hotel={hotelWithAvailableRooms?.hotel}
                            otherInfos={otherInfos}
                            selectedCurrency={selectedCurrency}
                            roomType={selectedRoomType}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default HotelBooking;

const HotelAvailabilityTable = ({
    data,
    selectedCurrency,
    setSelectedRate,
    setSingleRateModalOpen,
    setSelectedRoomType,
    currentState,
}) => {
    const { noOfNights, roomPaxes, rooms } = data;
    const travellersCount = roomPaxes?.reduce((acc, item) => {
        return acc + item?.noOfAdults;
    }, 0);

    return (
        <div className="p-3">
            {rooms?.map(({ roomTypeId, rates, roomType, standardName }) => (
                <div key={roomTypeId} className="p-3 border m-2">
                    <div className="pb-1 font-semibold capitalize">
                        {standardName || roomType?.roomName}
                    </div>
                    <div className="grid gap-2">
                        {rates.map((rate, index) => (
                            <div
                                key={index}
                                className="border-t border-gray-300"
                            >
                                <div className="flex max-md:grid items-center justify-between pt-3">
                                    <div>
                                        <span className="text-sm text-gray-500 capitalize">
                                            {rate?.rateName}{" "}
                                            {rate?.isClonedRate && `(CLONED)`}{" "}
                                            <span className="text-[10px] text-center bg-gray-400 text-gray-100 py-1 px-1 rounded-sm ">
                                                {rate?.provider}
                                            </span>
                                        </span>
                                        <ul className="list-disc ml-5 text-[12px]">
                                            <li>
                                                {(travellersCount || 0) +
                                                    " Travellers & " +
                                                    (data?.roomPaxes?.length ||
                                                        0) +
                                                    " Rooms"}
                                            </li>
                                            {rate?.cancellationType && (
                                                <li>
                                                    {rate?.cancellationType} (
                                                    {rate?.appliedPromotionCancellation
                                                        ? "Promotion"
                                                        : "Contract"}
                                                    )
                                                </li>
                                            )}

                                            {rate?.rateComments?.map(
                                                (rc, i) => (
                                                    <li
                                                        key={i}
                                                        className="text-stone-600"
                                                    >
                                                        {rc}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                    <div className="flex max-md:grid justify-between max-md:justify-normal max-md:pt-2 items-start gap-3">
                                        <div className="max-md:grid max-md:justify-center">
                                            <p className="text-[10px] text-center bg-gray-900 text-gray-100 py-1 px-2 rounded-sm ">
                                                Price for {noOfNights} nights
                                            </p>
                                            <div className="font-bold text-xl text-gray-800">
                                                {priceConversion(
                                                    rate?.netPrice,
                                                    selectedCurrency,
                                                    true
                                                )}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setSelectedRoomType(roomType);
                                                setSelectedRate(rate);
                                                setSingleRateModalOpen(true);
                                            }}
                                            disabled={Boolean(
                                                currentState == "book" &&
                                                    rate?.availableAllocation <
                                                        1
                                            )}
                                        >
                                            <span className="text-[12px] px-2">
                                                {currentState == "book"
                                                    ? rate?.availableAllocation <
                                                      1
                                                        ? "Not Available"
                                                        : "Booking Details"
                                                    : "View Details"}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

const Timer = ({
    expireTime,
    setIsExpired,
    isLoading,
    setHotelWithAvailableRooms,
}) => {
    const [timer, setTimer] = useState({
        day: 0,
        hour: 0,
        minute: 0,
        second: 0,
    });
    const getTime = (t) => {
        const time = Date.parse(t) - Date.now();
        const minute = Math.floor((time / 1000 / 60) % 60);
        const second = Math.floor((time / 1000) % 60);

        console.log(minute, second);
        // if (minute === 0 && second === 0) return;

        setTimer({
            day: Math.floor(time / (1000 * 60 * 60 * 24)),
            hour: Math.floor((time / (1000 * 60 * 60)) % 24),
            minute: Math.floor((time / 1000 / 60) % 60),
            second: Math.floor((time / 1000) % 60),
        });
    };

    useEffect(() => {
        let interval;

        if (!isLoading && expireTime) {
            if (Date.parse(expireTime) > Date.now()) {
                setIsExpired(false);
                interval = setInterval(() => getTime(expireTime), 1000);
            } else {
                setIsExpired(true);
                setHotelWithAvailableRooms({});
            }
        }

        return () => clearInterval(interval);
    });
    return (
        <div>
            <p className="text-[10px] text-gray-300 p-[2px]">Expires in</p>
            <div className="flex">
                <div className="h-7 w-14 rounded  shadow flex justify-center items-center  font-[500]">
                    {timer.minute}
                    <span className="text-[10px]">min</span>
                </div>
                <div className="h-7 w-14 rounded  shadow flex justify-center items-center  font-[500]">
                    {timer.second}
                    <span className="text-[10px]">sec</span>
                </div>
            </div>
        </div>
    );
};

const ShowSingleRateDetails2 = ({
    selectedCurrency,
    hotel,
    selectedRate,
    setSingleRateModalOpen,
    otherInfos,
}) => {
    const wrapperRef = useRef();

    useHandleClickOutside(wrapperRef, () => setSingleRateModalOpen(false));

    const adultLength = otherInfos.roomPaxes?.reduce((acc, item) => {
        return acc + item?.noOfAdults;
    }, 0);
    const childLength = otherInfos.roomPaxes?.reduce((acc, item) => {
        return acc + item?.noOfChildren;
    }, 0);

    const childrenAges = otherInfos.roomPaxes?.filter((item) => [
        ...item?.childrenAges,
    ]);

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h4 className="font-semibold">Details</h4>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setSingleRateModalOpen(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div>
                    <div id="sidebar" className="max-h-[50vh] overflow-y-auto">
                        <div className="px-5 pt-2">
                            <div className=" space-y-2">
                                {/* <p className="text-[11px] ">Hotel</p> */}
                                <h2 className="font-[700]">
                                    {hotel?.hotelName}
                                </h2>
                                <div className="flex">
                                    <div className="text-[13px] text-[#f7a827] flex gap-1">
                                        {hotel?.starCategory === "apartment" ||
                                        hotel?.starCategory === "hostel" ||
                                        hotel?.starCategory === "unrated" ? (
                                            <p className="pr-2 font-[700] capitalize">
                                                {hotel?.starCategory}
                                            </p>
                                        ) : (
                                            // <Rating
                                            //     value={Number(hotel?.starCategory)}
                                            //     color="#f7a827"
                                            // />
                                            <></>
                                        )}
                                    </div>
                                    <div className="">
                                        <p className="text-[10px] text-[#f7a827] font-medium rounded-sm px-2 py-[2px] bg-orange-100 ">
                                            {
                                                hotel?.accommodationType
                                                    ?.accommodationTypeName
                                            }
                                        </p>
                                    </div>
                                </div>
                                {hotel?.address?.length > 0 ? (
                                    <p className="text-xs font-[700] text-darktext">
                                        {hotel?.address}
                                    </p>
                                ) : (
                                    ""
                                )}
                                <p className="flex gap-2 items-center">
                                    <span className="">
                                        <ImLocation2 />
                                    </span>
                                    <span className="text-xs text-stone-500 capitalize">
                                        {hotel?.city?.cityName +
                                            ", " +
                                            hotel?.state?.stateName +
                                            ", " +
                                            hotel?.country?.countryName}
                                    </span>
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {hotel?.featuredAmenities
                                        ?.slice(0, 5)
                                        ?.map((item) => (
                                            <div
                                                key={item?._id}
                                                className="flex gap-2 items-center"
                                            >
                                                <p className="text-darktext">
                                                    <RxDotFilled />
                                                </p>
                                                <p className="text-xs capitalize">
                                                    {item?.name}
                                                </p>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                        <div className="w-full my-10 md:my-0 ">
                            <div className="flex gap-5  px-5 pt-2 rounded shadow-round">
                                <div className="w-full space-y-2">
                                    <h4 className="font-[600]">
                                        Your Booking Details
                                    </h4>
                                    <div className="flex gap-2 items-center justify-between border-b pb-1">
                                        <div className="">
                                            <p className="text-[12px] text-stone-500">
                                                Check-in
                                            </p>

                                            <p className="font-[600] text-[17px]">
                                                {formatDate(
                                                    otherInfos?.fromDate
                                                )}
                                            </p>
                                        </div>

                                        <div className="">
                                            <p className="text-[12px] text-stone-500">
                                                Check-out
                                            </p>
                                            <p className="font-[600] text-[17px]">
                                                {formatDate(otherInfos?.toDate)}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-[13px] text-stone-500">
                                        Total length of stay:
                                    </p>

                                    <p className="text-[14px] font-[600]">
                                        {otherInfos?.noOfNights} Nights &{" "}
                                        {Number(otherInfos?.noOfNights) + 1}{" "}
                                        Days{" "}
                                    </p>

                                    <p className="text-[13px] text-stone-500">
                                        No of rooms:
                                    </p>

                                    <p className="text-[14px] font-[600]">
                                        {otherInfos?.roomPaxes?.length +
                                            " Room" || "1 Room"}
                                    </p>

                                    <p className="text-[13px] text-stone-500">
                                        Paxes:
                                    </p>

                                    <p className="text-[14px] font-[600]">
                                        {adultLength} Adults & {childLength}{" "}
                                        Children
                                    </p>
                                    {Number(childLength) > 0 ? (
                                        <>
                                            <p className="text-[13px] text-stone-500">
                                                Children ages:
                                            </p>
                                            <div className="flex gap-2">
                                                {childrenAges?.map(
                                                    (item, ind) => (
                                                        <p
                                                            key={ind}
                                                            className="text-sm"
                                                        >
                                                            {item}{" "}
                                                            {ind ==
                                                            childrenAges?.length -
                                                                1
                                                                ? ""
                                                                : ","}
                                                        </p>
                                                    )
                                                )}
                                            </div>
                                        </>
                                    ) : (
                                        ""
                                    )}

                                    <div className="border-t pt-1">
                                        <p className="text-[14px] font-[600] pb-2">
                                            You selected:
                                        </p>

                                        <p className="text-[14px]">
                                            {selectedRate?.rateName}
                                        </p>
                                    </div>
                                </div>
                                <div className="w-full ">
                                    <div className="space-y-2 p-5 bg-[#2a5df11c] rounded-md">
                                        <h4 className="font-[600]">
                                            Price Details
                                        </h4>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Room Price : </span>
                                            <span>
                                                {" "}
                                                {selectedRate?.roomPrice}
                                            </span>
                                        </p>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Total Discount : </span>

                                            <span>
                                                {selectedRate?.totalOffer || 0}
                                            </span>
                                        </p>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Total Markups :</span>
                                            <span>{0}</span>
                                        </p>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Total Price : </span>

                                            <span>
                                                {selectedRate?.netPrice}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2 p-5">
                                <h4 className="font-[600]">
                                    Promotion Details
                                </h4>
                                <p className="text-[14px] font-[600] flex justify-between">
                                    <span>Promotion Added : </span>

                                    <span>
                                        {selectedRate?.isPromotionApplied
                                            ? "Yes"
                                            : "No"}
                                    </span>
                                </p>
                                {selectedRate?.appliedPromotions?.length && (
                                    <>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Promotion Rate Code : </span>

                                            <span>
                                                {
                                                    selectedRate
                                                        ?.appliedPromotions[0]
                                                        ?.rateCode
                                                }
                                            </span>
                                        </p>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Promotion Amount : </span>

                                            <span>
                                                {selectedRate
                                                    ?.appliedPromotions[0]
                                                    ?.discount || 0}
                                            </span>
                                        </p>
                                        <p className="text-[14px] font-[600] flex justify-between">
                                            <span>Promotion Type : </span>

                                            <span>
                                                {
                                                    selectedRate
                                                        ?.appliedPromotions[0]
                                                        ?.discountType
                                                }
                                            </span>
                                        </p>
                                    </>
                                )}
                                <p className="text-[14px] font-[600] flex justify-between">
                                    <span>Cancellation Type : </span>
                                    <span>
                                        {" "}
                                        {selectedRate?.cancellationType}
                                    </span>
                                </p>
                                <p className="text-[14px] font-[600] flex justify-between">
                                    <span>Cancellation Taken From : </span>

                                    <span>
                                        {selectedRate?.appliedPromotionCancellation
                                            ? "Promotion"
                                            : "Contract"}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-5  p-5 rounded shadow-round mt-2">
                        <div className="w-full space-y-2 bg-[#2a5df11c] rounded-md p-4">
                            {/* <h4 className="font-[600]">Pricing Details</h4> */}
                            <div className="flex gap-2 items-center justify-between  pb-1 text-lg">
                                <div className="">
                                    <p className="font-[700]">Total Price:</p>
                                </div>

                                <div className="">
                                    <p className="font-[700] ">
                                        {priceConversion(
                                            selectedRate?.netPrice,
                                            selectedCurrency,
                                            true
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 border-t flex items-center justify-end gap-[12px]">
                        <button disabled className="w-[150px]">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ShowSingleRateDetails = ({
    selectedCurrency,
    hotel,
    selectedRate,
    otherInfos,
    roomType,
}) => {
    const sections = {
        contracts: "Contracts",
        discounts: "Discounts",
        "meal-upgrades": "Meal Upgrades",
        "room-upgrades": "Room Upgrades",
        staypays: "Stay Pays",
        policies: "Cancellation Policies",
        ratekey: "Rate Key",
    };

    const [selectedSection, setSelectedSection] = useState("contracts");
    const [showDetailsField, setShowDetailsField] = useState(false);
    const [showCancellationPolicy, setShowCancellationPolicy] = useState(false);
    const [showCreatedModal, setShowCreatedModal] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    const [travellerDetails, setTravellerDetails] = useState([]);

    const adultLength = otherInfos?.roomPaxes?.reduce((acc, item) => {
        return acc + item?.noOfAdults;
    }, 0);
    const childLength = otherInfos?.roomPaxes?.reduce((acc, item) => {
        return acc + item?.noOfChildren;
    }, 0);

    const childrenAges =
        otherInfos?.roomPaxes?.flatMap((item) => item.childrenAges) || [];

    return (
        <div>
            <div id="sidebar" className="">
                <div className="px-5 pt-2">
                    <div className=" space-y-2">
                        {/* <p className="text-[11px] ">Hotel</p> */}
                        <h2 className="font-[700]">{hotel?.hotelName}</h2>
                        <div className="flex">
                            <div className="text-[13px] text-[#f7a827] flex gap-1">
                                {hotel?.starCategory === "apartment" ||
                                hotel?.starCategory === "hostel" ||
                                hotel?.starCategory === "unrated" ? (
                                    <p className="pr-2 font-[700] capitalize">
                                        {hotel?.starCategory}
                                    </p>
                                ) : (
                                    // <Rating
                                    //     value={Number(hotel?.starCategory)}
                                    //     color="#f7a827"
                                    // />
                                    <></>
                                )}
                            </div>
                            <div className="">
                                <p className="text-[10px] text-[#f7a827] font-medium rounded-sm px-2 py-[2px] bg-orange-100 ">
                                    {
                                        hotel?.accommodationType
                                            ?.accommodationTypeName
                                    }
                                </p>
                            </div>
                        </div>
                        {hotel?.address?.length > 0 ? (
                            <p className="text-xs font-[700] text-darktext">
                                {hotel?.address}
                            </p>
                        ) : (
                            ""
                        )}
                        <p className="flex gap-2 items-center">
                            <span className="">
                                <ImLocation2 />
                            </span>
                            <span className="text-xs text-stone-500 capitalize">
                                {hotel?.city?.cityName +
                                    ", " +
                                    hotel?.state?.stateName +
                                    ", " +
                                    hotel?.country?.countryName}
                            </span>
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {hotel?.featuredAmenities
                                ?.slice(0, 5)
                                ?.map((item) => (
                                    <div
                                        key={item?._id}
                                        className="flex gap-2 items-center"
                                    >
                                        <p className="text-darktext">
                                            <RxDotFilled />
                                        </p>
                                        <p className="text-xs capitalize">
                                            {item?.name}
                                        </p>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
                <div className="w-full my-10 md:my-0 ">
                    <div className="flex gap-5  px-5 pt-2 rounded shadow-round">
                        <div className="w-full space-y-2">
                            <h4 className="font-[600]">Your Booking Details</h4>
                            <div className="flex gap-10 items-center justify-start border-b pb-1">
                                <div className="">
                                    <p className="text-[12px] text-stone-500">
                                        Check-in
                                    </p>

                                    <p className="font-[600] text-[17px]">
                                        {formatDate(otherInfos?.fromDate)}
                                    </p>
                                </div>

                                <div className="">
                                    <p className="text-[12px] text-stone-500">
                                        Check-out
                                    </p>
                                    <p className="font-[600] text-[17px]">
                                        {formatDate(otherInfos?.toDate)}
                                    </p>
                                </div>
                            </div>
                            <p className="text-[13px] text-stone-500">
                                Total length of stay:
                            </p>

                            <p className="text-[14px] font-[600]">
                                {otherInfos?.noOfNights} Nights &{" "}
                                {Number(otherInfos?.noOfNights) + 1} Days{" "}
                            </p>

                            <p className="text-[13px] text-stone-500">
                                No of rooms:
                            </p>

                            <p className="text-[14px] font-[600]">
                                {otherInfos?.roomPaxes?.length + " Room" ||
                                    "1 Room"}
                            </p>

                            <p className="text-[13px] text-stone-500">Paxes:</p>

                            <p className="text-[14px] font-[600]">
                                {adultLength} Adults & {childLength} Children
                            </p>
                            {Number(childLength) > 0 ? (
                                <>
                                    <p className="text-[13px] text-stone-500">
                                        Children ages:
                                    </p>
                                    <div className="flex gap-2">
                                        {childrenAges?.map((item, ind) => (
                                            <p key={ind} className="text-sm">
                                                {item}{" "}
                                                {ind == childrenAges?.length - 1
                                                    ? ""
                                                    : ","}
                                            </p>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                ""
                            )}
                            <p className="text-[13px] text-stone-500">
                                Room Type:
                            </p>

                            <p className="text-[14px] font-[600] capitalize">
                                {roomType?.roomName}
                            </p>
                            <p className="text-[13px] text-stone-500">
                                Board Type:
                            </p>

                            <p className="text-[14px] font-[600] capitalize">
                                {selectedRate?.boardName} (
                                {selectedRate?.boardCode})
                            </p>
                            <p className="text-[13px] text-stone-500">
                                BasePlan:
                            </p>
                            <p className="text-[14px] font-[600] capitalize">
                                {selectedRate?.basePlanDetails
                                    ? `${selectedRate?.basePlanDetails?.boardName} (${selectedRate?.basePlanDetails?.boardShortName})`
                                    : "N/A"}
                            </p>
                            <p className="text-[13px] text-stone-500">
                                Meal Supplement:
                            </p>
                            <p className="text-[14px] font-[600] capitalize">
                                {selectedRate?.mealSupplement
                                    ? `${selectedRate?.mealSupplement?.mealSupplementName} (${selectedRate?.mealSupplement?.mealSupplementShortName})`
                                    : "N/A"}
                            </p>

                            <div className="space-y-2 border-t pt-1">
                                <h4 className="font-[600]">
                                    Cancellation Details
                                </h4>
                                <p className="text-[14px] font-[600] flex justify-between">
                                    <span>Cancellation Type : </span>
                                    <span>
                                        {" "}
                                        {selectedRate?.cancellationType}
                                    </span>
                                </p>
                                <p className="text-[14px] font-[600] flex justify-between">
                                    <span>Cancellation Taken From : </span>

                                    <span>
                                        {selectedRate?.appliedPromotionCancellation
                                            ? "Promotion"
                                            : "Contract"}
                                    </span>
                                </p>
                            </div>

                            <div className="border-t pt-1">
                                <p className="text-[14px] font-[600] pb-2">
                                    You selected:
                                </p>

                                <p className="text-[14px]">
                                    {selectedRate?.rateName}
                                </p>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="space-y-2 p-5 h-full shadow-md bg-[#2a5df11c] rounded-md">
                                <h4 className="font-[600]">Price Details</h4>
                                <div className="mt-6 px-2">
                                    <table className="w-full text-[15px]">
                                        <tbody>
                                            <tr>
                                                <td className="font-medium py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Gross Price
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right font-[600]">
                                                            {selectedRate?.grossPrice?.toFixed(
                                                                2
                                                            )}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Room Price (
                                                            {
                                                                selectedRate?.roomsCount
                                                            }{" "}
                                                            rooms for{" "}
                                                            {
                                                                selectedRate?.noOfNights
                                                            }{" "}
                                                            nights)
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {
                                                                selectedRate?.roomPrice
                                                            }
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Extra Bed supplement
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate?.extraBedSupplementPrice ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Child supplement
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate?.childSupplementPrice ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Meal supplement
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate?.mealSupplementPrice ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Mandatory Addon
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate?.mandatoryAddOnPrice ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Addon Supplement
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate?.addOnSupplementPrice ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Market Markup
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate
                                                                ?.markup
                                                                ?.adminMarketMarkup ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Admin Markup
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate
                                                                ?.markup
                                                                ?.adminB2bMarkup ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Agent To Sub Agent
                                                            Markup
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate
                                                                ?.markup
                                                                ?.subAgentMarkup ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Client Markup
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate
                                                                ?.markup
                                                                ?.clientMarkup ||
                                                                0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Total Fee
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            {selectedRate?.totalFee?.toFixed(
                                                                2
                                                            ) || 0}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="font-medium py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Total Offer
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right font-[600]">
                                                            -{" "}
                                                            {
                                                                selectedRate?.totalOffer
                                                            }
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Stay Pay Offer
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            -{" "}
                                                            {
                                                                selectedRate?.stayPayOffer
                                                            }
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="text-grayColor py-1 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Discount Offer
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right">
                                                            -{" "}
                                                            {
                                                                selectedRate?.discountOffer
                                                            }
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="font-medium py-2 w-full">
                                                    <div className="flex gap-[15px] items-center w-full">
                                                        <span className="">
                                                            Net Price
                                                        </span>
                                                        <div className="border-b border-dashed flex-1"></div>
                                                        <span className="text-right font-[600] text-lg text-green-500 whitespace-nowrap">
                                                            AED{" "}
                                                            {selectedRate?.netPrice?.toFixed(
                                                                2
                                                            )}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-7 p-5">
                <div className="flex items-center">
                    <ul className="dir-btn">
                        {Object.keys(sections)?.map((section, index) => {
                            return (
                                <li
                                    key={index}
                                    className={
                                        selectedSection === section
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() => {
                                        setSelectedSection(section);
                                    }}
                                >
                                    <span>{sections[section]}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {selectedSection === "contracts" && (
                    <div className="overflow-x-auto mt-2">
                        {selectedRate?.contracts?.length < 1 ? (
                            <div className="p-4 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Contracts Found
                                </span>
                            </div>
                        ) : (
                            <table className="w-full text-[14px]">
                                <tbody>
                                    <tr className="odd:bg-[#f3f6f9]">
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Date
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Contract
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Special Rate
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Room Price
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Meal Supp Price
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Ex.Bed Price
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Chd suppl Price
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Net Price
                                        </td>
                                    </tr>
                                    {selectedRate?.contracts?.map(
                                        (contract, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="odd:bg-[#f3f6f9]"
                                                >
                                                    <td className="p-2">
                                                        {formatDate(
                                                            contract?.date
                                                        )}
                                                    </td>
                                                    <td className="p-2">
                                                        {
                                                            contract
                                                                ?.contractDetails
                                                                ?.rateName
                                                        }{" "}
                                                        (
                                                        {
                                                            contract
                                                                ?.contractDetails
                                                                ?.rateCode
                                                        }
                                                        )
                                                    </td>
                                                    <td className="p-2">
                                                        {contract?.isSpecialRate ===
                                                        true
                                                            ? "Yes"
                                                            : "No"}{" "}
                                                        {(contract?.isSpecialRate ===
                                                            true) ===
                                                        true
                                                            ? `(${contract?.appliedRateCode})`
                                                            : ""}
                                                    </td>
                                                    <td className="p-2 whitespace-nowrap">
                                                        {contract?.roomPrice}{" "}
                                                        AED
                                                    </td>
                                                    <td className="p-2 whitespace-nowrap">
                                                        {
                                                            contract?.mealSupplementPrice
                                                        }{" "}
                                                        AED
                                                    </td>
                                                    <td className="p-2 whitespace-nowrap">
                                                        {
                                                            contract?.extraBedSupplementPrice
                                                        }{" "}
                                                        AED
                                                    </td>
                                                    <td className="p-2 whitespace-nowrap">
                                                        {
                                                            contract?.childSupplementPrice
                                                        }{" "}
                                                        AED
                                                    </td>
                                                    <td className="p-2 whitespace-nowrap">
                                                        {contract?.netPrice} AED
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {selectedSection === "discounts" && (
                    <div className="overflow-x-auto mt-2">
                        {selectedRate?.appliedDiscounts?.length < 1 ? (
                            <div className="p-4 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Discounts Found
                                </span>
                            </div>
                        ) : (
                            <table className="w-full text-[14px]">
                                <tbody>
                                    <tr className="odd:bg-[#f3f6f9]">
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Promotion
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Rate Code
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Dates
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Discount
                                        </td>
                                    </tr>
                                    {selectedRate?.appliedDiscounts?.map(
                                        (discount, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="odd:bg-[#f3f6f9]"
                                                >
                                                    <td className="p-2">
                                                        {
                                                            discount?.promotion
                                                                ?.name
                                                        }
                                                    </td>
                                                    <td className="p-2">
                                                        {discount?.rateCode}
                                                    </td>
                                                    <td className="p-2">
                                                        {discount?.dates?.map(
                                                            (item, index) => {
                                                                return (
                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        {formatDate(
                                                                            item
                                                                        )}
                                                                        {index <
                                                                            discount
                                                                                ?.dates
                                                                                ?.length -
                                                                                1 &&
                                                                            ", "}
                                                                    </span>
                                                                );
                                                            }
                                                        )}
                                                    </td>
                                                    <td className="p-2">
                                                        {discount?.discount} AED
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {selectedSection === "meal-upgrades" && (
                    <div className="overflow-x-auto mt-2">
                        {selectedRate?.appliedMealUpgrades?.length < 1 ? (
                            <div className="p-4 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Meal Upgrades Found
                                </span>
                            </div>
                        ) : (
                            <table className="w-full text-[14px]">
                                <tbody>
                                    <tr className="odd:bg-[#f3f6f9]">
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Promotion
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Rate Code
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Dates
                                        </td>
                                    </tr>
                                    {selectedRate?.appliedMealUpgrades?.map(
                                        (mealUpgrade, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="odd:bg-[#f3f6f9]"
                                                >
                                                    <td className="p-2">
                                                        {
                                                            mealUpgrade
                                                                ?.promotion
                                                                ?.name
                                                        }
                                                    </td>
                                                    <td className="p-2">
                                                        {mealUpgrade?.rateCode}
                                                    </td>
                                                    <td className="p-2">
                                                        {mealUpgrade?.dates?.map(
                                                            (item, index) => {
                                                                return (
                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        {formatDate(
                                                                            item
                                                                        )}
                                                                        {index <
                                                                            mealUpgrade
                                                                                ?.dates
                                                                                ?.length -
                                                                                1 &&
                                                                            ", "}
                                                                    </span>
                                                                );
                                                            }
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {selectedSection === "room-upgrades" && (
                    <div className="overflow-x-auto mt-2">
                        {selectedRate?.appliedRoomTypeUpgrades?.length < 1 ? (
                            <div className="p-4 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Room Upgrades Found
                                </span>
                            </div>
                        ) : (
                            <table className="w-full text-[14px]">
                                <tbody>
                                    <tr className="odd:bg-[#f3f6f9]">
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Promotion
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Rate Code
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Dates
                                        </td>
                                    </tr>
                                    {selectedRate?.appliedRoomTypeUpgrades?.map(
                                        (roomTypeUpgrade, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="odd:bg-[#f3f6f9]"
                                                >
                                                    <td className="p-2">
                                                        {
                                                            roomTypeUpgrade
                                                                ?.promotion
                                                                ?.name
                                                        }
                                                    </td>
                                                    <td className="p-2">
                                                        {
                                                            roomTypeUpgrade?.rateCode
                                                        }
                                                    </td>
                                                    <td className="p-2">
                                                        {roomTypeUpgrade?.dates?.map(
                                                            (item, index) => {
                                                                return (
                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        {formatDate(
                                                                            item
                                                                        )}
                                                                        {index <
                                                                            roomTypeUpgrade
                                                                                ?.dates
                                                                                ?.length -
                                                                                1 &&
                                                                            ", "}
                                                                    </span>
                                                                );
                                                            }
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {selectedSection === "staypays" && (
                    <div className="overflow-x-auto mt-2">
                        {selectedRate?.appliedStayPays?.length < 1 ? (
                            <div className="p-4 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Staypays Found
                                </span>
                            </div>
                        ) : (
                            <table className="w-full text-[14px]">
                                <tbody>
                                    <tr className="odd:bg-[#f3f6f9]">
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Promotion
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Rate Code
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Dates
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Discount
                                        </td>
                                    </tr>
                                    {selectedRate?.appliedStayPays?.map(
                                        (staypay, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="odd:bg-[#f3f6f9]"
                                                >
                                                    <td className="p-2">
                                                        {
                                                            staypay?.promotion
                                                                ?.name
                                                        }
                                                    </td>
                                                    <td className="p-2">
                                                        {staypay?.rateCode}
                                                    </td>
                                                    <td className="p-2">
                                                        {staypay?.dates?.map(
                                                            (item, index) => {
                                                                return (
                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        {formatDate(
                                                                            item
                                                                        )}
                                                                        {index <
                                                                            staypay
                                                                                ?.dates
                                                                                ?.length -
                                                                                1 &&
                                                                            ", "}
                                                                    </span>
                                                                );
                                                            }
                                                        )}
                                                    </td>
                                                    <td className="p-2">
                                                        {staypay?.discount} AED
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {selectedSection === "policies" && (
                    <div className="overflow-x-auto mt-2">
                        {selectedRate?.cancellationPolicies?.length < 1 ? (
                            <div className="p-4 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No Cancellation Policies Found
                                </span>
                            </div>
                        ) : (
                            <table className="w-full text-[14px]">
                                <tbody>
                                    <tr className="odd:bg-[#f3f6f9]">
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            From
                                        </td>
                                        <td className="p-2 text-sm text-grayColor font-medium">
                                            Amount
                                        </td>
                                    </tr>
                                    {selectedRate?.cancellationPolicies?.map(
                                        (policy, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="odd:bg-[#f3f6f9]"
                                                >
                                                    <td className="p-2">
                                                        {formatDate(
                                                            policy?.from
                                                        )}
                                                    </td>
                                                    <td className="p-2">
                                                        {policy?.amount || 0}{" "}
                                                        AED
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {selectedSection === "ratekey" && (
                    <div className="mt-2">
                        <div className="flex items-start gap-[10px]">
                            <span className="whitespace-nowrap">Rate Key:</span>
                            <div>
                                <span className="text-[14px] bg-yellow-500 break-all">
                                    {selectedRate?.rateKey}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-start gap-[10px]">
                            <span className="whitespace-nowrap">
                                Rate Key Raw:
                            </span>
                            <div>
                                <span className="text-[14px] bg-yellow-500 break-all">
                                    {selectedRate?.rateKeyRaw}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="flex gap-5  p-5 rounded shadow-round mt-2">
                <div className="w-full space-y-2 bg-[#2a5df11c] shadow-md rounded-md p-4">
                    {/* <h4 className="font-[600]">Pricing Details</h4> */}
                    <div className="flex gap-2 items-center justify-between  pb-1 text-lg">
                        <div className="">
                            <p className="font-[700]">Total Price:</p>
                        </div>

                        <div className="">
                            <p className="font-[700] ">
                                {priceConversion(
                                    selectedRate?.netPrice,
                                    selectedCurrency,
                                    true
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {otherInfos?.isForBooking && (
                <div className="p-4 border-t flex items-center justify-end gap-[12px]">
                    <button
                        disabled={!selectedRate?.rateKey}
                        className="w-[150px]"
                        onClick={() => setShowCancellationPolicy(true)}
                    >
                        Proceed
                    </button>
                </div>
            )}
            {showCancellationPolicy && (
                <CancellationPolicyModal
                    rateKey={selectedRate?.rateKey}
                    setShowCancellationPolicy={setShowCancellationPolicy}
                    hotel={hotel}
                    otherInfos={otherInfos}
                    setShowDetailsField={setShowDetailsField}
                    setTravellerDetails={setTravellerDetails}
                    selectedCurrency={selectedCurrency}
                />
            )}
            {showDetailsField && (
                <TravellersDetails
                    travellerDetails={travellerDetails}
                    rateKey={selectedRate?.rateKey}
                    setShowDetailsField={setShowDetailsField}
                    hotel={hotel}
                    otherInfos={otherInfos}
                    setOrderDetails={setOrderDetails}
                    setShowCreatedModal={setShowCreatedModal}
                />
            )}
            {showCreatedModal && orderDetails?.orderId && (
                <HotelOrderCreatedModal
                    setShowCreatedModal={setShowCreatedModal}
                    orderDetails={orderDetails}
                    otherInfos={otherInfos}
                />
            )}
        </div>
    );
};

const TravellersDetails = ({
    travellerDetails,
    rateKey,
    setShowDetailsField,
    hotel,
    otherInfos,
    setOrderDetails,
    setShowCreatedModal,
}) => {
    const [travellerDetailsFinal, setTravellerDetailsFinal] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [contactDetails, setContactDetails] = useState({
        country: "",
        phoneNumber: "",
        email: "",
    });
    const [specialRequest, setSpecialRequest] = useState("");
    const [error, setError] = useState("");

    const wrapperRef = useRef();
    const { countries } = useSelector((state) => state.general);
    const { jwtToken } = useSelector((state) => state.admin);

    useHandleClickOutside(wrapperRef, () => setShowDetailsField(false));

    const addNewTravellerDetails = ({ len, value }) => {
        const tempTravellerDetails = [];
        for (let i = 0; i < len; i++) {
            tempTravellerDetails.push({
                roomId: value[i]?.roomId,
                title: value[i]?.title,
                firstName: value[i]?.firstName,
                lastName: value[i]?.lastName,
                age: value[i]?.age,
                gender: value[i]?.gender,
                type: value[i]?.type?.split(" ")?.[0]?.toLowerCase(),
            });
        }
        setTravellerDetailsFinal(tempTravellerDetails);
    };

    useEffect(() => {
        addNewTravellerDetails({
            len: travellerDetails?.length,
            value: travellerDetails,
        });
    }, [travellerDetails]);

    const handleTravellerDetailOnchange = ({ index, name, value }) => {
        travellerDetailsFinal[index][name] = value;
        setTravellerDetailsFinal(travellerDetailsFinal);
    };

    const handleChange = ({ index, name, value }) => {
        handleTravellerDetailOnchange({
            index,
            name,
            value,
        });
    };

    const handleContactChange = (e) => {
        return setContactDetails({
            ...contactDetails,
            [e.target.name]: e.target.value,
        });
    };

    const handleBooking = async () => {
        try {
            setIsLoading(true);
            setError("");
            const response = await axios.post(
                "/hotels/orders/b2b/create",
                {
                    rateKey,
                    hotelId: hotel?._id,
                    travellerDetails: travellerDetailsFinal,
                    contactDetails,
                    specialRequest,
                    searchId: otherInfos?.searchId,
                    resellerId: otherInfos?.resellerId,
                    paymentMethod: "wallet",
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            if (response?.data?.orderId) {
                setOrderDetails({
                    orderId: response?.data?.orderId,
                    orderRefId: response?.data?.orderRefId,
                });
                setShowDetailsField(false);
                setShowCreatedModal(true);
            }
        } catch (error) {
            console.error(error);
            setError(
                error?.response?.data?.error || error?.response?.data?.message
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[800px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium">Travellers Details</h2>
                </div>
                <div className="p-4">
                    <div>
                        <div className="">
                            {travellerDetails?.map((item, index) => (
                                <div key={index}>
                                    <p className="text-xs text-stone-500 font-[800] uppercase py-1">
                                        {item?.type}
                                    </p>
                                    <div className="grid grid-cols-2 gap-7 py-3">
                                        <div className="flex gap-2">
                                            <div className="relative w-[25%] h-12 py-3">
                                                <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                                    Title
                                                </span>
                                                <select
                                                    // className="block w-full outline-none bg-transparent text-sm text-gray-400 font-medium"
                                                    value={item?.title}
                                                    onChange={(e) =>
                                                        handleChange({
                                                            index: index,
                                                            name: "title",
                                                            value: e.target
                                                                .value,
                                                        })
                                                    }
                                                    required
                                                >
                                                    <option hidden></option>
                                                    <option value={"Mr"}>
                                                        Mr
                                                    </option>
                                                    <option value={"Mrs"}>
                                                        Mrs
                                                    </option>
                                                    <option value={"Ms"}>
                                                        Ms
                                                    </option>
                                                </select>
                                            </div>
                                            <div className="relative w-[75%] h-12 py-3">
                                                <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                                    First Name
                                                </span>
                                                <input
                                                    className="block w-full outline-none bg-transparent text-sm text-gray-700"
                                                    type="text"
                                                    value={item?.firstName}
                                                    onChange={(e) =>
                                                        handleChange({
                                                            index: index,
                                                            name: "firstName",
                                                            value: e.target
                                                                .value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="relative w-[75%] h-12 py-3">
                                                <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                                    Last Name
                                                </span>
                                                <input
                                                    className="block w-full outline-none bg-transparent text-sm text-gray-700"
                                                    type="text"
                                                    value={item?.lastName}
                                                    onChange={(e) =>
                                                        handleChange({
                                                            index: index,
                                                            name: "lastName",
                                                            value: e.target
                                                                .value,
                                                        })
                                                    }
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pt-2">
                            <div className="relative w-full py-3">
                                <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                    Special Request
                                </span>
                                <textarea
                                    value={specialRequest}
                                    onChange={(e) =>
                                        setSpecialRequest(e.target.value)
                                    }
                                    className="block w-full outline-none bg-transparent text-sm text-gray-700"
                                />
                            </div>
                        </div>

                        <div className="py-4">
                            <p className="text-xs text-stone-500 font-[800] uppercase py-1">
                                Contact Details
                            </p>
                            <div className="grid grid-cols-2 gap-7 py-3">
                                <div className="">
                                    <div className="relative w-full h-12 py-3">
                                        <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                            Email Address
                                        </span>
                                        <input
                                            className="block w-full outline-none bg-transparent text-sm text-gray-700"
                                            type="email"
                                            name="email"
                                            value={contactDetails.email}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="relative w-[25%] h-12 py-3">
                                        <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                            Code
                                        </span>
                                        <select
                                            className="block w-full outline-none bg-transparent text-sm text-gray-700"
                                            name="country"
                                            value={contactDetails.country}
                                            onChange={handleContactChange}
                                            required
                                        >
                                            <option hidden></option>
                                            {countries?.map((item) => (
                                                <option
                                                    className="capitalize"
                                                    key={item?._id}
                                                    value={item?._id}
                                                >{`${item?.countryName} (${item?.phonecode})`}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="relative w-[75%] h-12 py-3">
                                        <span className="absolute bottom-full left-0 -mb-1 transform translate-y-0.5 text-xs text-gray-700 rounded px-1">
                                            Phone Number
                                        </span>
                                        <input
                                            className="block w-full outline-none bg-transparent text-sm text-gray-700"
                                            type="number"
                                            name="phoneNumber"
                                            value={contactDetails.phoneNumber}
                                            onChange={handleContactChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                            <p className="text-stone-500 text-xs">
                                Your Booking details will be sent to this email
                                address and phone number.
                            </p>
                        </div>
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                disabled={isLoading}
                                onClick={() => setShowDetailsField(false)}
                            >
                                Cancel
                            </button>
                            <button
                                disabled={
                                    isLoading ||
                                    !rateKey ||
                                    !travellerDetailsFinal?.length
                                }
                                className="w-[150px]"
                                onClick={handleBooking}
                            >
                                {isLoading ? <BtnLoader /> : "Create Order"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HotelOrderCreatedModal = ({
    setShowCreatedModal,
    orderDetails,
    otherInfos,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();

    const [otp, setOtp] = useState({
        one: "",
        two: "",
        three: "",
        four: "",
        five: "",
    });

    const oneRef = useRef(null);
    useEffect(() => {
        oneRef.current.focus();
    }, []);

    const handleCompleteBooking = async () => {
        try {
            setIsLoading(true);
            setError("");
            const response = await axios.post(
                `/hotels/orders/b2b/${orderDetails?.orderId}/complete`,
                {
                    resellerId: otherInfos?.resellerId,
                    otp:
                        otp?.one +
                        otp?.two +
                        otp?.three +
                        otp?.four +
                        otp?.five,
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            if (response?.data?.referenceNumber) {
                setShowCreatedModal(false);
                navigate(`/hotels/reservation/${response?.data?._id}`);
            }
        } catch (error) {
            console.error(error);
            setError(error?.response?.data?.error);
        } finally {
            setIsLoading(false);
        }
    };

    const onChangeHandler = (e) => {
        if (!otp[e.target.name] || !e.target.value) {
            setOtp((prev) => {
                return { ...prev, [e.target.name]: e.target.value };
            });
        }

        if (e.target.value) {
            const next = e.target.tabIndex;
            if (next < 5) {
                e.target.parentNode.childNodes[next].focus();
            }
        } else {
            const next = e.target.tabIndex - 2;
            if (next > -1) {
                e.target.parentNode.childNodes[next].focus();
            }
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div className="bg-[#fff] w-full max-h-[90vh] max-w-[800px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto">
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium">
                        Hotel Order Created Successfully!
                    </h2>
                </div>
                <div className="p-4">
                    <div>
                        <div>
                            Order Reference Id : {orderDetails?.orderRefId}
                        </div>
                        <div>
                            <div className="text-gray-600 flex justify-center py-5">
                                <div className="mt-2">
                                    <div className="flex justify-center w-full">
                                        <div className="flex items-center justify-center w-12 h-12 mb-5 bg-gray-200 text-blue-500 rounded-full text-2xl">
                                            <MdPassword />
                                        </div>
                                    </div>
                                    <h1 className="text-xl text-center font-bold">
                                        OTP Verification
                                    </h1>
                                    <span className="text-sm">
                                        Enter the OTP received from the reseller
                                    </span>
                                </div>
                            </div>
                            <div
                                id="otp"
                                className="flex flex-row justify-center text-center  my-5"
                            >
                                <input
                                    ref={oneRef}
                                    className="m-2 no-spinner border h-10 w-10 text-center form-control rounded bg-white border-gray-300 outline-none text-gray-600"
                                    type="text"
                                    id="first"
                                    maxLength={1}
                                    tabIndex={1}
                                    name="one"
                                    value={otp.one}
                                    onChange={onChangeHandler}
                                />
                                <input
                                    className="m-2 no-spinner border h-10 w-10 text-center form-control rounded bg-white border-gray-300 outline-none text-gray-600"
                                    type="text"
                                    id="second"
                                    maxLength={1}
                                    tabIndex={2}
                                    name="two"
                                    value={otp.two}
                                    onChange={onChangeHandler}
                                />
                                <input
                                    className="m-2 no-spinner border h-10 w-10 text-center form-control rounded bg-white border-gray-300 outline-none text-gray-600"
                                    type="text"
                                    id="third"
                                    maxLength={1}
                                    tabIndex={3}
                                    name="three"
                                    value={otp.three}
                                    onChange={onChangeHandler}
                                />
                                <input
                                    className="m-2 no-spinner border h-10 w-10 text-center form-control rounded bg-white border-gray-300 outline-none text-gray-600"
                                    type="text"
                                    id="fourth"
                                    maxLength={1}
                                    tabIndex={4}
                                    name="four"
                                    value={otp.four}
                                    onChange={onChangeHandler}
                                />
                                <input
                                    className="m-2 no-spinner border h-10 w-10 text-center form-control rounded bg-white border-gray-300 outline-none text-gray-600"
                                    type="text"
                                    id="fifth"
                                    maxLength={1}
                                    tabIndex={5}
                                    name="five"
                                    value={otp.five}
                                    onChange={onChangeHandler}
                                />
                            </div>
                        </div>
                        <p className="text-stone-500 text-xs">
                            Click the complete order button for completing the
                            hotel order.
                        </p>
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                disabled={isLoading}
                                onClick={() => setShowCreatedModal(false)}
                            >
                                Cancel
                            </button>
                            <button
                                disabled={
                                    isLoading || !orderDetails?.orderId || !otp
                                }
                                className="w-[150px]"
                                onClick={handleCompleteBooking}
                            >
                                {isLoading ? <BtnLoader /> : "Complete Booking"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CancellationPolicyModal = ({
    setShowCancellationPolicy,
    rateKey,
    hotel,
    otherInfos,
    setShowDetailsField,
    setTravellerDetails,
    selectedCurrency,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);
    const [appliedHotelRate, setAppliedHotelRate] = useState({});

    useEffect(() => {
        const checkRoomRate = async () => {
            try {
                setIsLoading(true);
                setError("");
                const response = await axios.post(
                    `/hotels/orders/b2b/room-rate`,
                    {
                        resellerId: otherInfos?.resellerId,
                        hotelId: hotel._id,
                        searchId: otherInfos?.searchId,
                        rateKey,
                    },
                    {
                        headers: { authorization: `Bearer ${jwtToken}` },
                    }
                );

                setAppliedHotelRate(response.data?.rate);
                setTravellerDetails(response.data?.travellerDetails);
            } catch (error) {
                console.error(error);
                setError(error?.response?.data?.error);
            } finally {
                setIsLoading(false);
            }
        };
        checkRoomRate();
    }, []);

    console.log(appliedHotelRate, "[appliedHotelRate]");

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div className="bg-[#fff] w-full max-h-[90vh] max-w-[800px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto">
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium">Cancellation Policy Details</h2>
                </div>
                <div className="p-4">
                    <div>
                        {isLoading ? (
                            <div className="text-stone-500 text-sm">
                                Fetching Cancellation Policies...
                            </div>
                        ) : (
                            <div>
                                {appliedHotelRate?.cancellationPolicies
                                    ?.length ? (
                                    <div className="bg-white shadow-round rounded w-full ">
                                        <h3 className="text-md tracking-tight text-gray-400 font-[700]">
                                            Cancellation Policies
                                        </h3>
                                        <ul className="list-disc m-2">
                                            {appliedHotelRate?.cancellationPolicies?.map(
                                                (item, index) => (
                                                    <li
                                                        key={index}
                                                        className="text-stone-500 text-sm"
                                                    >
                                                        {item}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                ) : (
                                    ""
                                )}
                                {appliedHotelRate?.rateComments?.length ? (
                                    <div className="bg-white shadow-round rounded w-full">
                                        <h3 className="text-md tracking-tight text-gray-400 font-[700]">
                                            Rate Comments
                                        </h3>
                                        <ul className="list-disc m-2">
                                            {appliedHotelRate?.rateComments?.map(
                                                (item, index) => (
                                                    <li
                                                        key={index}
                                                        className="text-stone-500 text-sm"
                                                        dangerouslySetInnerHTML={{
                                                            __html: item,
                                                        }}
                                                    ></li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                ) : (
                                    ""
                                )}
                            </div>
                        )}

                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}
                        <div>
                            <div className="mt-4 flex items-center justify-start gap-[12px] font-medium">
                                {appliedHotelRate?.netPrice &&
                                    "Net Price: " +
                                        priceConversion(
                                            appliedHotelRate?.netPrice,
                                            selectedCurrency,
                                            true
                                        )}{" "}
                            </div>
                        </div>
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                className="bg-slate-300 text-textColor px-[15px]"
                                type="button"
                                disabled={isLoading}
                                onClick={() => setShowCancellationPolicy(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="w-[150px]"
                                disabled={isLoading || error}
                                onClick={() => {
                                    setShowCancellationPolicy(false);
                                    setShowDetailsField(true);
                                }}
                            >
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
