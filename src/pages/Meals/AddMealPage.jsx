import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../axios";
import { BtnLoader } from "../../components";
export default function AddMealPage() {
    const [data, setData] = useState({
        mealName: "",
        adultPrice: "",
        childPrice: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const { jwtToken } = useSelector((state) => state.admin);
    const navigate = useNavigate();
    const handleChange = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };
    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");
            await axios.post("/meals/add", data, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });
            navigate("/meals/meal-list");
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, try again",
            );
        }
        setIsLoading(false);
    };
    return (
        <div>
            {" "}
            {/* PAGE HEADER */}{" "}
            <div className="bg-white flex items-center justify-between px-6 shadow-sm border-t py-2">
                {" "}
                <h1 className="font-[600] text-[15px]">Add Meal</h1>{" "}
                <div className="text-sm text-grayColor">
                    {" "}
                    <Link to="/" className="text-textColor">
                        {" "}
                        Dashboard{" "}
                    </Link>{" "}
                    <span> {">"} </span>{" "}
                    <Link to="/meals/meal-list" className="text-textColor">
                        {" "}
                        Meals{" "}
                    </Link>{" "}
                    <span> {">"} </span> <span>Add</span>{" "}
                </div>{" "}
            </div>{" "}
            {/* FORM */}{" "}
            <div className="p-6">
                {" "}
                <div className="bg-white rounded p-6 shadow-sm">
                    {" "}
                    <form onSubmit={handleSubmit}>
                        {" "}
                        <div className="grid grid-cols-3 gap-4">
                            {" "}
                            <div>
                                {" "}
                                <label>Meal Name</label>{" "}
                                <input
                                    type="text"
                                    name="mealName"
                                    placeholder="Enter meal name"
                                    value={data.mealName}
                                    onChange={handleChange}
                                    required
                                />{" "}
                            </div>{" "}
                            <div>
                                {" "}
                                <label>Adult Price</label>{" "}
                                <input
                                    type="number"
                                    name="adultPrice"
                                    placeholder="Enter adult price"
                                    value={data.adultPrice}
                                    onChange={handleChange}
                                    required
                                />{" "}
                            </div>{" "}
                            <div>
                                {" "}
                                <label>Child Price</label>{" "}
                                <input
                                    type="number"
                                    name="childPrice"
                                    placeholder="Enter child price"
                                    value={data.childPrice}
                                    onChange={handleChange}
                                    required
                                />{" "}
                            </div>{" "}
                        </div>{" "}
                        {error && (
                            <span className="text-sm block text-red-500 mt-2">
                                {" "}
                                {error}{" "}
                            </span>
                        )}{" "}
                        <div className="mt-4 flex items-center justify-end gap-[12px]">
                            {" "}
                            <button
                                type="button"
                                className="bg-slate-300 text-textColor px-[15px]"
                                onClick={() => navigate(-1)}
                            >
                                {" "}
                                Cancel{" "}
                            </button>{" "}
                            <button className="w-[120px]">
                                {" "}
                                {isLoading ? <BtnLoader /> : "Add Meal"}{" "}
                            </button>{" "}
                        </div>{" "}
                    </form>{" "}
                </div>{" "}
            </div>{" "}
        </div>
    );
}
