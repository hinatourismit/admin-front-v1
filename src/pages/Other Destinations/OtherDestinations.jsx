import React, { useEffect, useState } from "react"
import { BiEditAlt } from "react-icons/bi"
import { MdDelete } from "react-icons/md"
import { Link, useSearchParams } from "react-router-dom"
import { useSelector } from "react-redux"
import axios from "../../axios"
import { PageLoader, Pagination } from "../../components"
import { config } from "../../constants"

export default function OtherDestinationsPage() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [destinations, setDestinations] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editData, setEditData] = useState(null)
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        total: 0,
    })

    const { jwtToken } = useSelector((state) => state.admin)

    const fetchDestinations = async ({ skip } = {}) => {
        try {
            setIsLoading(true)
            const finalSkip = skip ?? filters.skip
            const response = await axios.get(
                `/other-destinations/all?skip=${finalSkip}&limit=${filters.limit}`,
                { headers: { authorization: `Bearer ${jwtToken}` } },
            )
            const { destinations, totalDestinations } = response.data
            setDestinations(destinations)
            setFilters((prev) => ({ ...prev, total: totalDestinations }))
            setIsLoading(false)
        } catch (err) {
            console.log(err)
            setIsLoading(false)
        }
    }

    const toggleActive = async (id) => {
        try {
            const response = await axios.patch(
                `/other-destinations/toggle-active/${id}`,
                {},
                { headers: { authorization: `Bearer ${jwtToken}` } },
            )
            setDestinations((prev) =>
                prev.map((dest) =>
                    dest._id === id
                        ? { ...dest, isActive: response.data.isActive }
                        : dest,
                ),
            )
        } catch (err) {
            console.log(err)
        }
    }

    const handleModalClose = () => {
        setShowModal(false)
        setEditData(null)
    }

    const handleSuccess = (newDest, isEdit) => {
        if (isEdit) {
            setDestinations((prev) =>
                prev.map((d) => (d._id === newDest._id ? newDest : d)),
            )
        } else {
            setDestinations((prev) => [newDest, ...prev])
        }
        handleModalClose()
    }

    useEffect(() => {
        const skipFromUrl = Number(searchParams.get("skip")) || 0
        setFilters((prev) => ({ ...prev, skip: skipFromUrl }))
        fetchDestinations({ skip: skipFromUrl })
    }, [searchParams])

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Other Destinations
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Other Destinations</span>
                </div>
            </div>

            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">All Other Destinations</h1>
                            <button
                                className="px-3"
                                onClick={() => setShowModal(true)}
                            >
                                + Add Other Destination
                            </button>
                        </div>

                        {destinations?.length < 1 ? (
                            <div className="p-6 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No other destinations found
                                </span>
                            </div>
                        ) : (
                            <div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">Image</th>
                                            <th className="font-[500] p-3">Destination Name</th>
                                            <th className="font-[500] p-3">Tagline</th>
                                            <th className="font-[500] p-3">Country</th>
                                            <th className="font-[500] p-3">Status</th>
                                            <th className="font-[500] p-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {destinations?.map((dest, index) => (
                                            <tr
                                                key={index}
                                                className="border-b border-tableBorderColor"
                                            >
                                                <td className="p-3">
                                                    <img
                                                        src={config.SERVER_URL + dest?.image}
                                                        alt={dest?.destinationName}
                                                        className="w-[50px] h-[40px] rounded object-cover"
                                                    />
                                                </td>
                                                <td className="p-3 capitalize">
                                                    {dest?.destinationName}
                                                </td>
                                                <td className="p-3 text-grayColor">
                                                    {dest?.tagline || "-"}
                                                </td>
                                                <td className="p-3 capitalize">
                                                    {dest?.country?.countryName || "N/A"}
                                                </td>
                                                <td className="p-3">
                                                    <span
                                                        className={`px-3 py-1 rounded text-[12px] font-medium ${
                                                            dest?.isActive
                                                                ? "bg-green-100 text-green-600"
                                                                : "bg-red-100 text-red-500"
                                                        }`}
                                                    >
                                                        {dest?.isActive ? "Active" : "Inactive"}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex gap-[10px]">
                                                        <button
                                                            className="h-auto bg-transparent text-red-500 text-xl"
                                                            onClick={() => toggleActive(dest?._id)}
                                                        >
                                                            <MdDelete />
                                                        </button>
                                                        <button
                                                            className="h-auto bg-transparent text-green-500 text-xl"
                                                            onClick={() => {
                                                                setEditData(dest)
                                                                setShowModal(true)
                                                            }}
                                                        >
                                                            <BiEditAlt />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <div className="p-4">
                                    <Pagination
                                        limit={filters?.limit}
                                        skip={filters?.skip}
                                        total={filters?.total}
                                        incOrDecSkip={(number) => {
                                            setSearchParams((prev) => {
                                                const params = Object.fromEntries(prev.entries())
                                                return { ...params, skip: filters.skip + number }
                                            })
                                        }}
                                        updateSkip={(skip) => {
                                            setSearchParams((prev) => {
                                                const params = Object.fromEntries(prev.entries())
                                                return { ...params, skip }
                                            })
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {showModal && (
                <OtherDestinationModal
                    editData={editData}
                    onClose={handleModalClose}
                    onSuccess={handleSuccess}
                    jwtToken={jwtToken}
                />
            )}
        </div>
    )
}

function OtherDestinationModal({ editData, onClose, onSuccess, jwtToken }) {
    const isEdit = Boolean(editData)
    const [countries, setCountries] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const [form, setForm] = useState({
        destinationName: editData?.destinationName || "",
        tagline: editData?.tagline || "",
        country: editData?.country?._id || editData?.country || "",
        isActive: editData?.isActive ?? true,
    })
    const [image, setImage] = useState(null)

    const fetchCountries = async () => {
        try {
            const response = await axios.get(`/general/1`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            })
            setCountries(response.data?.countries || [])
        } catch (err) {
            console.log(err)
        }
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            setIsLoading(true)
            setError("")

            const formData = new FormData()
            formData.append("destinationName", form.destinationName)
            formData.append("tagline", form.tagline)
            formData.append("country", form.country)
            formData.append("isActive", form.isActive)
            if (image) formData.append("image", image)

            let response
            if (isEdit) {
                response = await axios.patch(
                    `/other-destinations/update/${editData._id}`,
                    formData,
                    { headers: { authorization: `Bearer ${jwtToken}` } },
                )
            } else {
                response = await axios.post(
                    `/other-destinations/add`,
                    formData,
                    { headers: { authorization: `Bearer ${jwtToken}` } },
                )
            }

            onSuccess(response.data, isEdit)
        } catch (err) {
            setError(err?.response?.data?.message || "Something went wrong")
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchCountries()
    }, [])

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-[16px] font-semibold">
                        {isEdit ? "Edit Other Destination" : "Add Other Destination"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="h-auto bg-transparent text-gray-500 text-xl hover:text-gray-800"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-6">
                    {error && (
                        <div className="bg-red-100 text-red-500 text-sm p-3 rounded mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm mb-1">
                                Destination Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="destinationName"
                                value={form.destinationName}
                                onChange={handleChange}
                                placeholder="Ex: Bali"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-1">
                                Tagline
                            </label>
                            <input
                                type="text"
                                name="tagline"
                                value={form.tagline}
                                onChange={handleChange}
                                placeholder="Ex: Jewel of the Indian Ocean"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-1">
                                Image{" "}
                                {!isEdit && <span className="text-red-500">*</span>}
                            </label>
                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.webp"
                                onChange={(e) => setImage(e.target.files[0])}
                                required={!isEdit}
                            />
                            {editData?.image && !image && (
                                <img
                                    src={config?.SERVER_URL + editData.image}
                                    alt="current"
                                    className="mt-2 w-full max-h-[100px] object-cover rounded"
                                />
                            )}
                        </div>

                        <div>
                            <label className="block text-sm mb-1">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="country"
                                value={form.country}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Country</option>
                                {countries.map((country) => (
                                    <option key={country._id} value={country._id}>
                                        {country.countryName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="isActive"
                                id="isActive"
                                checked={form.isActive}
                                onChange={handleChange}
                                className="w-4 h-4"
                            />
                            <label htmlFor="isActive" className="text-sm">
                                Active
                            </label>
                        </div>

                        <div className="flex items-center gap-3 mt-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-5 py-2 bg-[#1a1a2e] text-white rounded text-sm font-medium disabled:opacity-60"
                            >
                                {isLoading
                                    ? "Loading..."
                                    : isEdit
                                    ? "Update Destination"
                                    : "Add Destination"}
                            </button>
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-5 py-2 bg-gray-200 text-gray-700 rounded text-sm font-medium"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}