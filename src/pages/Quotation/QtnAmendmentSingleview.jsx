import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { PageLoader } from "../../components";
import { config } from "../../constants";

function QtnAmendmentSingleview() {
  const { id } = useParams();

  const { jwtToken } = useSelector((state) => state.admin);

  const [isLoading, setIsLoading] = useState(false);
  const [amendment, setAmendment] = useState({});
  const [excursionDetails, setExcursionDetails] = useState([]);
  const fetchSingleQtnAmendment = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(`/quotations/amendment/${id}`, {
        headers: { Authorization: `Bearer ${jwtToken}` },
      });
      setAmendment(res.data.amendment);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSingleQtnAmendment();
  }, []);

  return (
    <div>
      <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
        <h1 className="font-semibold text-[15px] uppercase">
          Quotation Amendment
        </h1>
        <div className="text-sm text-gray-500">
          <Link to="/" className="text-blue-500">
            Dashboard{" "}
          </Link>
          <span>{">"} </span>
          <span>Quotation</span>
          <span>{">"} </span>
          <span>Amendment</span>
          <span>{">"} </span>
          <span>Single</span>
        </div>
      </div>

      <div className="p-6">
        {!isLoading ? (
          <div className="bg-white w-full h-auto p-5 shadow-md rounded-md">
            <div className="mb-4">
              <h1 className="text-2xl font-bold">Amendment Details</h1>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Left Column */}
              <div>
                <table className="w-full text-sm">
                  <tbody>
                    <tr>
                      <td className="p-2 font-medium">Quotation Number</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.quotationNumber || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Client Name</td>
                      <td className="p-2">:</td>
                      <td className="p-2">{amendment.clientName || "N/A"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Pax Type</td>
                      <td className="p-2">:</td>
                      <td className="p-2">{amendment.paxType || "N/A"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">No. of Adults</td>
                      <td className="p-2">:</td>
                      <td className="p-2">{amendment.noOfAdults || "N/A"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">No. of Nights</td>
                      <td className="p-2">:</td>
                      <td className="p-2">{amendment.noOfNights || "N/A"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Check-In Date</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {new Date(amendment.checkInDate).toLocaleDateString() ||
                          "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Check-Out Date</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {new Date(
                          amendment.checkOutDate
                        ).toLocaleDateString() || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Hotel Disabled Remark</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.hotelDisabledRemark || "N/A"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Right Column */}
              <div>
                <table className="w-full text-sm">
                  <tbody>
                    <tr>
                      <td className="p-2 font-medium">Arrival Airport</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.arrivalAirportName || "N/A"} (
                        {amendment.arrivalIataCode || "N/A"})
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Arrival Terminal</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.arrivalTerminalCode || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Departure Airport</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.departureAirportName || "N/A"} (
                        {amendment.departureIataCode || "N/A"})
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Departure Terminal</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.departureTerminalCode || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Confirmed By</td>
                      <td className="p-2">:</td>
                      <td className="p-2">{amendment.confirmedBy || "N/A"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Created By</td>
                      <td className="p-2">:</td>
                      <td className="p-2">{amendment.createdBy || "N/A"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">Custom Markup</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        {amendment.customMarkup} ({amendment.customMarkupType})
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 font-medium">PDF Link</td>
                      <td className="p-2">:</td>
                      <td className="p-2">
                        <a
                          href={config.SERVER_URL + amendment.pdf}
                          target="_blank"
                          className="text-blue-500 underline"
                          rel="noopener noreferrer"
                        >
                          Download PDF
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {amendment?.hotelQuotation?.stays?.length ? (
              <div className="pt-5">
                <div className=" bg-white border shadow-md p-4">
                  <div>
                    <h2 className="text-xl font-bold mb-4">Hotel Details</h2>
                    {amendment?.hotelQuotation?.stays.map((stay, index) => (
                      <div key={index} className="mb-6 pb-6">
                        <p className="mb-2">
                          <strong>Hotel Name:</strong>{" "}
                          {stay.hotels[0].hotelName}
                        </p>
                        <p className="mb-2">
                          <strong>Location:</strong> {stay.hotels[0].city},{" "}
                          {stay.hotels[0].country}
                        </p>
                        <p className="mb-2">
                          <strong>Check-In Date:</strong>{" "}
                          {new Date(
                            stay.hotels[0].checkInDate
                          ).toLocaleDateString()}
                        </p>
                        <p className="mb-2">
                          <strong>Check-Out Date:</strong>{" "}
                          {new Date(
                            stay.hotels[0].checkOutDate
                          ).toLocaleDateString()}
                        </p>
                        <p className="mb-2">
                          <strong>Star Category:</strong>{" "}
                          {stay.hotels[0].starCategory}
                        </p>
                        <p className="mb-2">
                          <strong>Room Type:</strong>{" "}
                          {stay.hotels[0].roomTypeName}
                        </p>
                        <p className="mb-2">
                          <strong>Board Type:</strong>{" "}
                          {stay.hotels[0].boardTypeCode}
                        </p>

                        <h3 className="text-lg font-semibold mt-4 mb-2">
                          Room Occupancy List
                        </h3>
                        <div className="overflow-x-auto">
                          <table className="table-auto w-full border-collapse border border-gray-200">
                            <thead className="bg-gray-100">
                              <tr>
                                <th className="border px-4 py-2">Occupancy</th>
                                <th className="border px-4 py-2">Price</th>
                              </tr>
                            </thead>
                            <tbody>
                              {stay.roomOccupancyList.map((occupancy, idx) => (
                                <tr key={idx} className="text-center">
                                  <td className="border px-2 py-1">
                                    {occupancy.occupancyShortName}
                                  </td>
                                  <td className="border px-2 py-1">
                                    {occupancy.price || "-"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}

            <div className="p-4 space-y-4">
              {amendment?.transferQuotation?.length > 0 ? (
                <div className="space-y-4">
                  {amendment?.transferQuotation.map((item, index) => (
                    <div
                      key={index}
                      className="bg-white shadow-lg rounded-lg border border-gray-200 p-4"
                    >
                      <h2 className="text-2xl font-semibold mb-2">
                        Stay Number: {item.stayNo}
                      </h2>
                      {item.stays.map((stay, idx) => (
                        <div
                          key={idx}
                          className="border-t border-gray-300 pt-4 mt-4"
                        >
                          <h3 className="text-xl font-medium mb-2">
                            Transfer Type: {stay.transferType}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <p className="text-gray-700 flex items-center gap-1">
                              <strong>From:</strong> {stay.transferFromName}{" "}
                              (Terminal: {stay.transferArrivalTerminalName})
                            </p>
                            <p className="text-gray-700 flex items-center gap-1">
                              <strong>To:</strong> {stay.transferToName}
                            </p>
                          </div>
                          <p className="text-gray-600 mb-2">
                            <strong>Arrival Terminal Code:</strong>{" "}
                            {stay.transferArrivalTerminalCode}
                          </p>
                          <p className="text-gray-600 mb-4">
                            <strong>Departure Terminal Code:</strong>{" "}
                            {stay.transferDepartureTerminalCode}
                          </p>
                          {stay.vehicleTypes.length > 0 && (
                            <div>
                              <h4 className="text-lg font-medium mb-2">
                                Vehicles:
                              </h4>
                              <ul className="list-disc list-inside pl-4">
                                {stay.vehicleTypes.map((vehicle, vIndex) => (
                                  <li
                                    key={vIndex}
                                    className="text-gray-700 mb-1"
                                  >
                                    {vehicle.name} - Count: {vehicle.count},
                                    Occupancy: {vehicle.occupancy}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                ""
              )}
            </div>

            {amendment?.excursionQuotation?.excursions?.length > 0 ? (
              <div className="bg-white shadow-lg p-6 rounded-md">
                <h2 className="text-xl font-bold mb-4">Excursion Details</h2>
                {amendment?.excursionQuotation?.excursions?.length > 0 ? (
                  <table className="min-w-full table-auto">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2 text-left">#No</th>
                        <th className="px-4 py-2 text-left">Excursion Name</th>
                        <th className="px-4 py-2 text-left">Adult Price</th>
                        <th className="px-4 py-2 text-left">Child Price</th>
                        <th className="px-4 py-2 text-left">Transfer Type</th>
                        <th className="px-4 py-2 text-left">
                          Private Transfer Cost
                        </th>
                        <th className="px-4 py-2 text-left">
                          Private Transfer Markup
                        </th>
                        <th className="px-4 py-2 text-left">Vehicle Type</th>
                        <th className="px-4 py-2 text-left">Vehicle Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      {amendment.excursionQuotation.excursions.map(
                        (excursion, index) => (
                          <tr key={excursion._id} className="border-b">
                            <td className="px-4 py-2">{index + 1}</td>
                            <td className="px-4 py-2">
                              {excursion.excursionName || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.adultPrice || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.childPrice || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.transferType || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.pvtTransferCost || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.pvtTransferMarketMarkup || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.vehicleType?.map(
                                (vehicle) => vehicle.vehicle || "N/A"
                              )}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.vehicleType?.map(
                                (vehicle) => vehicle.count || "N/A"
                              )}
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                ) : (
                  <p>No excursions found.</p>
                )}
              </div>
            ) : (
              ""
            )}

            {amendment?.excSupplementQuotation?.excursions?.length > 0 ? (
              <div className="bg-white shadow-lg p-6 rounded-md">
                <h2 className="text-xl font-bold mb-4">
                  Excursion Suppliments Details
                </h2>
                {amendment?.excSupplementQuotation?.excursions?.length > 0 ? (
                  <table className="min-w-full table-auto">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2 text-left">#No</th>
                        <th className="px-4 py-2 text-left">Excursion Name</th>
                        <th className="px-4 py-2 text-left">Adult Price</th>
                        <th className="px-4 py-2 text-left">Child Price</th>
                        <th className="px-4 py-2 text-left">Transfer Type</th>
                        <th className="px-4 py-2 text-left">
                          Private Transfer Cost
                        </th>
                        <th className="px-4 py-2 text-left">
                          Private Transfer Markup
                        </th>
                        <th className="px-4 py-2 text-left">Vehicle Type</th>
                        <th className="px-4 py-2 text-left">Vehicle Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      {amendment.excSupplementQuotation.excursions.map(
                        (excursion, index) => (
                          <tr key={excursion._id} className="border-b">
                            <td className="px-4 py-2">{index + 1}</td>
                            <td className="px-4 py-2">
                              {excursion.excursionName || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.adultPrice || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.childPrice || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.transferType || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.pvtTransferCost || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.pvtTransferMarketMarkup || "N/A"}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.vehicleType?.map(
                                (vehicle) => vehicle.vehicle || "N/A"
                              )}
                            </td>
                            <td className="px-4 py-2">
                              {excursion.vehicleType?.map(
                                (vehicle) => vehicle.count || "N/A"
                              )}
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                ) : (
                  <p>No excursions found.</p>
                )}
              </div>
            ) : (
              ""
            )}

            {amendment?.guides?.length ? (
              <div className="pt-5">
                <h2 className="text-lg font-bold mb-2">Guide Details</h2>
                {amendment?.guides?.length > 0 ? (
                  <table className="table-auto w-full border-collapse border border-gray-200">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-2">Name</th>
                        <th className="border border-gray-300 p-2">
                          Duration (hours)
                        </th>
                        <th className="border border-gray-300 p-2">
                          Price (AED)
                        </th>
                        <th className="border border-gray-300 p-2">
                          From Date
                        </th>
                        <th className="border border-gray-300 p-2">To Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {amendment?.guides.map((guide) => (
                        <tr key={guide._id} className="text-center">
                          <td className="border border-gray-300 p-2">
                            {guide.name}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {guide.duration}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {guide.prices.price}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {new Date(
                              guide.prices.fromDate
                            ).toLocaleDateString()}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {new Date(guide.prices.toDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p>No guides available</p>
                )}
              </div>
            ) : (
              ""
            )}
          </div>
        ) : (
          <PageLoader />
        )}
      </div>
    </div>
  );
}

export default QtnAmendmentSingleview;
