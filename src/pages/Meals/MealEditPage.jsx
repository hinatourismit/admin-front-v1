import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

import axios from "../../axios";
import { BtnLoader } from "../../components";

export default function EditMealPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { jwtToken } = useSelector((state) => state.admin);

    const [data, setData] = useState({
        mealName: "",
        adultPrice: "",
        childPrice: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchMeal = async () => {
        try {
            const response = await axios.get(`/meals/single/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });

            const { mealName, adultPrice, childPrice } = response.data;

            setData({
                mealName,
                adultPrice,
                childPrice,
            });
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchMeal();
    }, []);

    const handleChange = (e) => {
        setData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            await axios.patch(
                `/meals/update/${id}`,
                data,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            navigate("/meals/meal-list");
        } catch (err) {
            setError(
                err?.response?.data?.error ||
                    "Something went wrong, try again"
            );
        }

        setIsLoading(false);
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">Edit Meal</h1>

                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard
                    </Link>
                    <span> {">"} </span>

                    <Link to="/meals/meal-list" className="text-textColor">
                        Meals
                    </Link>
                    <span> {">"} </span>

                    <span>Edit</span>
                </div>
            </div>

            <div className="p-6">
                <div className="bg-white rounded p-6 shadow-sm">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-3 gap-4">

                            <div>
                                <label>Meal Name</label>
                                <input
                                    type="text"
                                    name="mealName"
                                    placeholder="Enter Meal Name"
                                    value={data.mealName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Adult Price</label>
                                <input
                                    type="number"
                                    name="adultPrice"
                                    placeholder="Enter Adult Price"
                                    value={data.adultPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Child Price</label>
                                <input
                                    type="number"
                                    name="childPrice"
                                    placeholder="Enter Child Price"
                                    value={data.childPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {error}
                            </span>
                        )}

                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            <button
                                type="button"
                                className="bg-slate-300 text-textColor px-[15px]"
                                onClick={() => navigate(-1)}
                            >
                                Cancel
                            </button>

                            <button className="w-[120px]">
                                {isLoading ? <BtnLoader /> : "Update Meal"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}