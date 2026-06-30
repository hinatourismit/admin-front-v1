import { useDispatch, useSelector } from "react-redux";
import { GoLocation } from "react-icons/go";
import { FaBed } from "react-icons/fa";
import { addEnquiry } from "../../redux/slices/quotationSlice";
import { BtnLoader } from "../../components";

function SuggestionItem({ item, type, isLoading, onSelect }) {
    const icons = {
        hotel: <FaBed className="text-lg" />,
        city: <GoLocation className="text-lg" />,
        area: <GoLocation className="text-lg" />,
        state: <GoLocation className="text-lg" />,
    };

    return (
        <div
            key={item?._id}
            className="py-3 cursor-pointer capitalize text-darktext z-30 border-t text-sm"
            onClick={() => onSelect(item, type)}
        >
            {!isLoading ? (
                <>
                    <div className="flex items-center gap-1">
                        {icons[type]}
                        <span className="text-[15px] whitespace-nowrap">
                            {type === "hotel"
                                ? item?.hotelName
                                : item?.cityName || item?.areaName}
                        </span>
                        {item?.propertyCount ? (
                            <span className="text-[12px] text-gray-400 ml-auto">
                                ({item?.propertyCount})
                            </span>
                        ) : null}
                    </div>
                    <div className="flex flex-wrap gap-1 text-[12px] pl-6">
                        {item?.areaName && <span>{item?.areaName},</span>}
                        {item?.cityName && <span>{item?.cityName},</span>}
                        {item?.stateName && <span>{item?.stateName},</span>}
                        {item?.countryName && <span>{item?.countryName}</span>}
                    </div>
                </>
            ) : (
                <div className="w-full flex justify-center items-center">
                    <BtnLoader />
                </div>
            )}
        </div>
    );
}

function SuggestionList({ title, data, type, isLoading, onSelect }) {
    if (!data?.length) return null;

    return (
        <div className="">
            <p className="text-xs text-gray-600 font-[700] pb-2">{title}</p>
            {data.map((item) => (
                <SuggestionItem
                    key={item?._id}
                    item={item}
                    type={type}
                    isLoading={isLoading}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
}

function DatalistV2({
    datalist,
    suggestions,
    query,
    setLocality,
    setDatalist,
    setQuery,
    locality,
    isLoading,
    setIsHotel,
    setSearchQuery,
}) {
    const dispatch = useDispatch();
    const { enquiry, areas, cities } = useSelector((state) => state.quotations);

    const handleSelect = (item, type) => {
        setLocality(item?._id);
        setDatalist(false);

        const displayName =
            type === "hotel"
                ? `${item?.hotelName}, ${item?.cityName}, ${item?.stateName}, ${item?.countryName}`
                : type === "area"
                ? `${item?.areaName}, ${item?.cityName}, ${item?.stateName}, ${item?.countryName}`
                : `${item?.cityName}, ${item?.stateName}, ${item?.countryName}`;

        setQuery(displayName);

        dispatch(
            addEnquiry({
                ...enquiry,
                locality: item?._id,
                suggestionType: item?.suggestionType?.toUpperCase(),
            })
        );

        setSearchQuery({
            id: item?._id,
            suggestionType: item?.suggestionType?.toUpperCase(),
        });
        setIsHotel(type === "hotel");
    };

    const noResults =
        query.length > 3 &&
        !suggestions?.cities?.length &&
        !suggestions?.states?.length &&
        !suggestions?.areas?.length &&
        !suggestions?.hotels?.length;

    return (
        <>
            {datalist && (
                <div className="absolute max-h-[20em] w-[32em] mt-1 shadow border bg-white rounded-lg overflow-y-auto z-40">
                    <div className="w-full p-5 overflow-y-auto">
                        {/* Show Top Destinations if < 3 chars */}
                        {query.length < 3 &&
                            (cities?.length > 0 || areas?.length > 0) && (
                                <>
                                    <p className="text-xs text-gray-600 font-[700] pb-2">
                                        Top Destinations
                                    </p>
                                    <SuggestionList
                                        title=""
                                        data={cities}
                                        type="city"
                                        isLoading={isLoading}
                                        onSelect={handleSelect}
                                    />
                                    <SuggestionList
                                        title=""
                                        data={areas}
                                        type="area"
                                        isLoading={isLoading}
                                        onSelect={handleSelect}
                                    />
                                </>
                            )}

                        {/* Show Suggestions when input length > 2 */}
                        {query.length > 2 && (
                            <>
                                <SuggestionList
                                    title="Hotels"
                                    data={suggestions?.hotels}
                                    type="hotel"
                                    isLoading={isLoading}
                                    onSelect={handleSelect}
                                />
                                <SuggestionList
                                    title="Cities"
                                    data={suggestions?.cities}
                                    type="city"
                                    isLoading={isLoading}
                                    onSelect={handleSelect}
                                />
                                <SuggestionList
                                    title="Areas"
                                    data={suggestions?.areas}
                                    type="area"
                                    isLoading={isLoading}
                                    onSelect={handleSelect}
                                />
                                <SuggestionList
                                    title="States"
                                    data={suggestions?.states}
                                    type="state"
                                    isLoading={isLoading}
                                    onSelect={handleSelect}
                                />
                            </>
                        )}

                        {/* No Results */}
                        {noResults && (
                            <div className="w-full flex justify-center items-center text-xs">
                                <BtnLoader />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

export default DatalistV2;
