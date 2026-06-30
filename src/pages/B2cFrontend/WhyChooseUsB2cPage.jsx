import React, { useEffect, useState } from "react"
import { BiEditAlt } from "react-icons/bi"
import { MdDelete } from "react-icons/md"
import { Link, useSearchParams } from "react-router-dom"
import { useSelector } from "react-redux"
import axios from "../../axios"
import { PageLoader, Pagination } from "../../components"
import { config } from "../../constants"

export default function WhyChooseUsB2cPage() {
    const [items, setItems] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editData, setEditData] = useState(null)
    const [filters, setFilters] = useState({ skip: 0, limit: 10, total: 0 })
    const [searchParams, setSearchParams] = useSearchParams()

    const { jwtToken } = useSelector((state) => state.admin)

    const fetchItems = async ({ skip } = {}) => {
        try {
            setIsLoading(true)
            const finalSkip = skip ?? filters.skip
            const response = await axios.get(
                `/frontend/b2c/why-choose-us/all?skip=${finalSkip}&limit=${filters.limit}`,
                { headers: { authorization: `Bearer ${jwtToken}` } }
            )
            setItems(response.data?.whyChooseUs || [])
            setFilters((prev) => ({ ...prev, total: response.data?.total || 0 }))
        } catch (err) {
            console.log(err)
        } finally {
            setIsLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this?")) return
        try {
            await axios.delete(`/frontend/b2c/why-choose-us/delete/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            })
            setItems((prev) => prev.filter((item) => item._id !== id))
        } catch (err) {
            console.log(err)
        }
    }

    const handleModalClose = () => {
        setShowModal(false)
        setEditData(null)
    }

    const handleSuccess = (newItem, isEdit) => {
        if (isEdit) {
            setItems((prev) => prev.map((d) => (d._id === newItem._id ? newItem : d)))
        } else {
            setItems((prev) => [newItem, ...prev])
        }
        handleModalClose()
    }

    useEffect(() => {
        const skipFromUrl = Number(searchParams.get("skip")) || 0
        setFilters((prev) => ({ ...prev, skip: skipFromUrl }))
        fetchItems({ skip: skipFromUrl })
    }, [searchParams])

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">Why Choose Us</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">Dashboard </Link>
                    <span>{">"} </span>
                    <span>Why Choose Us</span>
                </div>
            </div>

            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">All Points</h1>
                            <button className="px-3" onClick={() => setShowModal(true)}>
                                + Add Point
                            </button>
                        </div>

                        {items?.length < 1 ? (
                            <div className="p-6 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    No points found. Add your first one!
                                </span>
                            </div>
                        ) : (
                            <div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">#</th>
                                            <th className="font-[500] p-3">Icon</th>
                                            <th className="font-[500] p-3">Title</th>
                                            <th className="font-[500] p-3">Description</th>
                                            <th className="font-[500] p-3">Status</th>
                                            <th className="font-[500] p-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {items.map((item, index) => (
                                            <tr key={index} className="border-b border-tableBorderColor">
                                                <td className="p-3 text-grayColor">
                                                    {filters.skip + index + 1}
                                                </td>
                                                <td className="p-3">
                                                    {item?.icon ? (
                                                        <img
                                                            src={config.SERVER_URL + item?.icon}
                                                            alt="icon"
                                                            className="w-9 h-9 object-contain rounded"
                                                        />
                                                    ) : (
                                                        <span className="text-grayColor text-xs">No icon</span>
                                                    )}
                                                </td>
                                                <td className="p-3 font-medium">{item?.title}</td>
                                                <td className="p-3 text-grayColor max-w-[300px] truncate">
                                                    {item?.description || "-"}
                                                </td>
                                                <td className="p-3">
                                                    <span
                                                        className={`px-3 py-1 rounded text-[12px] font-medium ${
                                                            item?.isActive
                                                                ? "bg-green-100 text-green-600"
                                                                : "bg-red-100 text-red-500"
                                                        }`}
                                                    >
                                                        {item?.isActive ? "Active" : "Inactive"}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex gap-[10px]">
                                                        <button
                                                            className="h-auto bg-transparent text-red-500 text-xl"
                                                            onClick={() => handleDelete(item?._id)}
                                                        >
                                                            <MdDelete />
                                                        </button>
                                                        <button
                                                            className="h-auto bg-transparent text-green-500 text-xl"
                                                            onClick={() => {
                                                                setEditData(item)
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
                                        incOrDecSkip={(number) =>
                                            setSearchParams((prev) => ({
                                                ...Object.fromEntries(prev.entries()),
                                                skip: filters.skip + number,
                                            }))
                                        }
                                        updateSkip={(skip) =>
                                            setSearchParams((prev) => ({
                                                ...Object.fromEntries(prev.entries()),
                                                skip,
                                            }))
                                        }
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {showModal && (
                <WhyChooseUsModal
                    editData={editData}
                    onClose={handleModalClose}
                    onSuccess={handleSuccess}
                    jwtToken={jwtToken}
                />
            )}
        </div>
    )
}

function WhyChooseUsModal({ editData, onClose, onSuccess, jwtToken }) {
    const isEdit = Boolean(editData)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const [icon, setIcon] = useState(null)
    const [form, setForm] = useState({
        title: editData?.title || "",
        description: editData?.description || "",
        isActive: editData?.isActive ?? true,
    })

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
            formData.append("title", form.title)
            formData.append("description", form.description)
            formData.append("isActive", form.isActive)
            if (icon) formData.append("icon", icon)

            let response
            if (isEdit) {
                response = await axios.patch(
                    `/frontend/b2c/why-choose-us/update/${editData._id}`,
                    formData,
                    { headers: { authorization: `Bearer ${jwtToken}` } }
                )
            } else {
                response = await axios.post(
                    `/frontend/b2c/why-choose-us/add`,
                    formData,
                    { headers: { authorization: `Bearer ${jwtToken}` } }
                )
            }

            onSuccess(response.data, isEdit)
        } catch (err) {
            setError(err?.response?.data?.message || "Something went wrong")
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-[16px] font-semibold">
                        {isEdit ? "Edit Point" : "Add Point"}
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
                        {/* Title */}
                        <div>
                            <label className="block text-sm mb-1">
                                Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Ex: Trusted Travel Experts Since 2012"
                                required
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm mb-1">Description</label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Ex: Over a decade of crafting unforgettable journeys..."
                                rows={3}
                                className="w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            />
                        </div>

                        {/* Icon */}
                        <div>
                            <label className="block text-sm mb-1">
                                Icon (image){" "}
                                {!isEdit && <span className="text-red-500">*</span>}
                            </label>
                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.webp,.svg"
                                onChange={(e) => setIcon(e.target.files[0])}
                                required={!isEdit}
                            />
                            {editData?.icon && !icon && (
                                <img
                                    src={config?.SERVER_URL + editData.icon}
                                    alt="current icon"
                                    className="mt-2 w-12 h-12 object-contain rounded border p-1"
                                />
                            )}
                        </div>

                        {/* isActive */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="isActive"
                                id="isActive"
                                checked={form.isActive}
                                onChange={handleChange}
                                className="w-4 h-4"
                            />
                            <label htmlFor="isActive" className="text-sm">Active</label>
                        </div>

                        {/* Buttons */}
                        <div className="flex items-center gap-3 mt-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-5 py-2 bg-[#1a1a2e] text-white rounded text-sm font-medium disabled:opacity-60"
                            >
                                {isLoading ? "Loading..." : isEdit ? "Update" : "Add Point"}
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