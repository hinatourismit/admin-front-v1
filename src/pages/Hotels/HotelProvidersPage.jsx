import React, { useEffect, useState } from "react";
import { BiEditAlt } from "react-icons/bi";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";
import UpsertHotelProvidersModal from "../../features/HotelProviders/components/UpsertHotelProvidersModal";
import { hasPermission } from "../../utils";

export default function HotelProvidersPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [upserHotelProviderModel, setUpserHotelProviderModel] = useState({
    open: false,
    isEdit: false,
    isCreate: false,
  });
  const [selectedProvider, setSelectedProvider] = useState({});
  const [hotelProviders, setHotelProviders] = useState([]);

  const [filters, setFilters] = useState({
    skip: 0,
    limit: 10,
    totalHotelProviders: 0,
    searchQuery: "",
  });

  const { jwtToken, admin } = useSelector((state) => state.admin);

  const isCreatePermission = hasPermission({
    roles: admin?.roles,
    name: "hotel-providers",
    permission: "create",
  });
  const isEditPermission = hasPermission({
    roles: admin?.roles,
    name: "hotel-providers",
    permission: "update",
  });
  const isDeletePermission = hasPermission({
    roles: admin?.roles,
    name: "hotel-providers",
    permission: "delete",
  });

  const fetchHotelProviders = async () => {
    try {
      setIsLoading(true);

      const response = await axios.get(
        `/hotels/providers/all?skip=${filters.skip}&limit=${filters.limit}&searchQuery=${filters.searchQuery}`,
        {
          headers: { authorization: `Bearer ${jwtToken}` },
        }
      );

      setHotelProviders(response.data?.hotelProviders);
      setFilters((prev) => {
        return {
          ...prev,
          totalHotelProviders: response?.data?.totalHotelProviders,
        };
      });
      setIsLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchHotelProviders();
  }, [filters.skip, filters.limit]);

  const ProvidersList = () => {
    return (
      <div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
              <tr>
                <th className="font-[500] p-3">Provider Name</th>
                <th className="font-[500] p-3">Email</th>
                <th className="font-[500] p-3">Address</th>
                <th className="font-[500] p-3">Website</th>
                <th className="font-[500] p-3">Country</th>
                <th className="font-[500] p-3">Phone Number</th>
                <th className="font-[500] p-3">Status</th>
                <th className="font-[500] p-3">RoomTypeAvailable</th>
                <th className="font-[500] p-3">GenderRequired</th>
                <th className="font-[500] p-3">AgeRequired</th>
                <th className="font-[500] p-3">All QuestsRequired</th>
                {(isEditPermission || isDeletePermission) && (
                  <th className="font-[500] p-3">Action</th>
                )}
              </tr>
            </thead>
            <tbody className="text-sm">
              {hotelProviders?.map((provider, index) => {
                return (
                  <tr className="border-b border-tableBorderColor" key={index}>
                    <td className="p-3 capitalize">{provider?.name}</td>
                    <td className="p-3">{provider?.email}</td>
                    <td className="p-3 capitalize">{provider?.address}</td>
                    <td className="p-3">{provider?.website || "N/A"}</td>
                    <td className="p-3 capitalize">
                      {provider?.country?.countryName}
                    </td>
                    <td className="p-3 capitalize">
                      {provider.country?.phonecode
                        ? provider.country?.phonecode
                        : "+0"}
                      {provider?.phoneNumber}
                    </td>
                    <td className="p-3 capitalize">
                      {provider?.isActive ? "Active" : "Inactive"}
                    </td>
                    <td className="p-3 capitalize">
                      {provider.configurations?.hasRoomTypeAvailable
                        ? "Yes"
                        : "No"}
                    </td>
                    <td className="p-3 capitalize">
                      {provider.configurations?.genderRequired ? "Yes" : "No"}
                    </td>
                    <td className="p-3 capitalize">
                      {provider.configurations?.ageRequired ? "Yes" : "No"}
                    </td>
                    <td className="p-3 capitalize">
                      {provider.configurations?.allGuestDetailsRequired
                        ? "Yes"
                        : "No"}
                    </td>

                    {(isEditPermission || isDeletePermission) && (
                      <td className="p-3">
                        <div className="flex gap-[10px]">
                          {isDeletePermission && (
                            <></>
                            // <button
                            //     className="h-auto bg-transparent text-red-500 text-xl"
                            // onClick={() =>
                            //     deleteBoardType(
                            //         boardType?._id
                            //     )
                            // }
                            // >
                            //     <MdDelete />
                            // </button>
                          )}

                          {isEditPermission && (
                            <button
                              className="h-auto bg-transparent text-green-500 text-xl"
                              onClick={() => {
                                setUpserHotelProviderModel({
                                  open: true,
                                  isEdit: true,
                                });
                                setSelectedProvider(provider);
                              }}
                            >
                              <BiEditAlt />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-4">
          <Pagination
            limit={filters?.limit}
            skip={filters?.skip}
            total={filters?.totalHotelProviders}
            incOrDecSkip={(number) =>
              setFilters((prev) => {
                return {
                  ...prev,
                  skip: prev.skip + number,
                };
              })
            }
            updateSkip={(skip) =>
              setFilters((prev) => {
                return { ...prev, skip };
              })
            }
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <div>
        <TopHeader />
        <div className="p-6">
          <div className="bg-white rounded shadow-sm">
            <div>
              {/* <TableHeader
                filters={filters}
                setFilters={setFilters}
                isCreatePermission={isCreatePermission}
              /> */}
              <div className="flex items-center justify-between border-b border-dashed p-4">
                <h1 className={"font-medium"}>{"Provider"}</h1>
                <div className="flex items-center gap-3">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (filters?.skip !== 0) {
                        setFilters((prev) => {
                          return {
                            ...prev,
                            skip: 0,
                          };
                        });
                      } else {
                        fetchHotelProviders();
                      }
                    }}
                    className="flex items-center gap-3"
                  >
                    <input
                      type="text"
                      placeholder="Search here..."
                      onChange={(e) => {
                        setFilters((prev) => {
                          return {
                            ...prev,
                            searchQuery: e.target.value,
                          };
                        });
                      }}
                      value={filters.searchQuery || ""}
                    />
                    <button type="submit" className="px-3 bg-primaryColor">
                      Search
                    </button>
                  </form>

                  {isCreatePermission && (
                    <button
                      className="px-3"
                      onClick={() => {
                        setUpserHotelProviderModel({
                          open: true,
                          isCreate: true,
                        });
                      }}
                    >
                      + Add Provider
                    </button>
                  )}
                </div>
              </div>
              {isLoading ? (
                <PageLoader />
              ) : hotelProviders?.length < 1 ? (
                <div className="p-6 flex flex-col items-center">
                  <span className="text-sm text-grayColor block mt-[6px]">
                    Oops.. No Providers Found
                  </span>
                </div>
              ) : (
                <ProvidersList />
              )}
            </div>
          </div>
        </div>
      </div>
      <div>
        {upserHotelProviderModel.open && (
          <UpsertHotelProvidersModal
            setHotelProviders={setHotelProviders}
            upserHotelProviderModel={upserHotelProviderModel}
            setUpserHotelProviderModel={setUpserHotelProviderModel}
            selectedProvider={selectedProvider}
            hotelProviders={hotelProviders}
          />
        )}
      </div>
    </>
  );
}

const TopHeader = () => {
  return (
    <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
      <h1 className="font-[600] text-[15px] uppercase">Providers</h1>
      <div className="text-sm text-grayColor">
        <Link to="/" className="text-textColor">
          Dashboard{" "}
        </Link>
        <span>{">"} </span>
        <Link to="/hotels" className="text-textColor">
          Hotels{" "}
        </Link>
        <span>{">"} </span>
        <span>Providers</span>
      </div>
    </div>
  );
};
