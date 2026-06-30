import { memo, useEffect, useRef, useState } from "react";
import { FaSearch } from "react-icons/fa";
import axios from "../../axios";
import { useSelector } from "react-redux";
import DatalistV2 from "./DataListV2";

const HotelSearch = ({ onSelectHotel }) => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [datalist, setDatalist] = useState(false);
    const [locality, setLocality] = useState("");
    const [searchQuery, setSearchQuery] = useState({
        suggestionType: "HOTEL",
        id: "",
    });
    const [isHotel, setIsHotel] = useState(false);
    const inputRef = useRef(null);

    const { jwtToken } = useSelector((state) => state.admin);

    const handleFocus = (e) => {
        setDatalist(true);
        setLocality("");
    };

    useEffect(() => {
        inputRef.current?.focus();
    }, []);


    useEffect(() => {
        onSelectHotel({ ...searchQuery, name: query });
    }, [searchQuery.id]);

    // This function simulates an API call to search for hotels

    const handleSearch = async (searchQuery) => {
        if (searchQuery.length < 2) {
            setResults([]);
            return;
        }

        setLoading(true);
        // Simulate API delay
        const response = await axios.get(
            `/quotations/hotels/availabilities/search/suggestions?search=${searchQuery}`,
            {
                headers: { authorization: `Bearer ${jwtToken}` },
            }
        );

        setResults(response.data);
        setLoading(false);
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            handleSearch(query);
        }, 300); // Debounce search to prevent excessive API calls

        return () => {
            clearTimeout(handler);
        };
    }, [query]);

    return (
        <div className="relative w-full">
            <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    value={query}
                    ref={inputRef}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={handleFocus}
                    placeholder="Search for a hotel..."
                    className="capitalize w-full p-2 pl-10 border text-sm border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-violet-200"
                />
            </div>

            {/* {loading && (
                <div className="absolute z-10 w-full mt-2 bg-white rounded-md shadow-lg p-4 text-center text-gray-500 text-sm">
                    Searching...
                </div>
            )} */}

            {query.length > 2 && (
                // <ul className="absolute z-10 w-full mt-2 bg-white rounded-md shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                //     {results.map((hotel) => (
                //         <li
                //             key={hotel.id}
                //             onClick={() => {
                //                 onSelectHotel({
                //                     hotelId: hotel.hotelId,
                //                     hotelName: hotel.hotelName,
                //                 });
                //                 setQuery(hotel.hotelName); // Display selected hotel name in the input
                //                 setResults([]); // Hide the results
                //             }}
                //             className="flex items-center p-3 cursor-pointer hover:bg-gray-100 transition-colors duration-150"
                //         >
                //             <FaHotel className="mr-3 text-blue-500" />
                //             <div>
                //                 <p className="font-semibold text-gray-800 text-sm">
                //                     {hotel.hotelName}
                //                 </p>
                //                 <p className="text-xs text-gray-500 flex items-center capitalize">
                //                     <MdLocationOn className="mr-1" />
                //                     {hotel.countryName}
                //                 </p>
                //             </div>
                //         </li>
                //     ))}
                // </ul>

                <DatalistV2
                    className="z-20"
                    locality={locality}
                    setLocality={setLocality}
                    datalist={datalist}
                    suggestions={results}
                    query={query}
                    setQuery={setQuery}
                    setDatalist={setDatalist}
                    isLoading={loading}
                    setIsHotel={setIsHotel}
                    setSearchQuery={setSearchQuery}
                />
            )}
        </div>
    );
};

export const HotelSearchSection = memo(HotelSearch);
