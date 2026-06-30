import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "../../axios";

export default function AddOtherDestinationForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);

    const [countries, setCountries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        destinationName: "",
        country: "",
        image: "",
        isActive: true,
    });

    const fetchCountries = async () => {
        try {
            const response = await axios.get(`/api/v1/admin/general/1`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });
            setCountries(response.data?.countries || []);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchDestination = async () => {
        try {
            const response = await axios.get(
                `/other-destinations/single/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );
            const dest = response.data;
            setForm({
                destinationName: dest.destinationName,
                country: dest.country?._id || dest.country,
                image: dest.image,
                isActive: dest.isActive,
            });
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            setError("");

            if (isEdit) {
                await axios.put(
                    `/other-destinations/update/${id}`,
                    form,
                    { headers: { authorization: `Bearer ${jwtToken}` } }
                );
            } else {
                await axios.post(
                    `/other-destinations/add`,
                    form,
                    { headers: { authorization: `Bearer ${jwtToken}` } }
                );
            }

            navigate("/other-destinations");
        } catch (err) {
            setError(
                err?.response?.data?.message || "Something went wrong"
            );
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCountries();
        if (isEdit) fetchDestination();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    {isEdit ? "Edit" : "Add"} Other Destination
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link to="/other-destinations" className="text-textColor">
                        Other Destinations{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>{isEdit ? "Edit" : "Add"}</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded shadow-sm p-6 max-w-xl">
                    {error && (
                        <div className="bg-red-100 text-red-500 text-sm p-3 rounded mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Destination Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Destination Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="destinationName"
                                value={form.destinationName}
                                onChange={handleChange}
                                placeholder="e.g. Bali"
                                required
                            />
                        </div>

                        {/* Country */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                                    <option
                                        key={country._id}
                                        value={country._id}
                                    >
                                        {country.countryName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Image URL <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="image"
                                value={form.image}
                                onChange={handleChange}
                                placeholder="/uploads/destinations/image.jpg"
                                required
                            />
                            {form.image && (
                                <img
                                    src={form.image}
                                    alt="preview"
                                    className="mt-2 w-full max-h-[150px] object-cover rounded"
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
                            <label
                                htmlFor="isActive"
                                className="text-sm font-medium text-gray-700"
                            >
                                Active
                            </label>
                        </div>

                        {/* Submit */}
                        <div className="flex items-center gap-3 mt-2">
                            <button
                                type="submit"
                                className="px-5"
                                disabled={isLoading}
                            >
                                {isLoading
                                    ? "Loading..."
                                    : isEdit
                                    ? "Update Destination"
                                    : "Add Destination"}
                            </button>
                            <Link to="/other-destinations">
                                <button
                                    type="button"
                                    className="bg-gray-200 text-gray-700 px-5"
                                >
                                    Cancel
                                </button>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}