import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "../../axios";
import { PageLoader } from "../../components";
import Pagination from "../../components/Pagination";
import { BiEditAlt } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
export default function MealsListPage() {
    const [meals, setMeals] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalMeals: 0,
        searchInput: "",
    });
    const [searchParams, setSearchParams] = useSearchParams();
    const { jwtToken } = useSelector((state) => state.admin);
    const prevSearchParams = () => {
        let params = {};
        for (let [key, value] of searchParams.entries()) {
            params[key] = value;
        }
        return params;
    };
    const fetchMeals = async ({ skip, limit, searchInput }) => {
        try {
            setIsLoading(true);
            const response = await axios.get(
                `/meals/all?skip=${skip}&limit=${limit}&search=${searchInput || ""}`,
                { headers: { Authorization: `Bearer ${jwtToken}` } },
            );
            setMeals(response?.data?.meals);
            setFilters((prev) => ({
                ...prev,
                totalMeals: response?.data?.totalMeals,
            }));
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    };
    const deleteMeal = async (id) => {
        try {
            await axios.delete(`/meals/delete/${id}`, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            });
            const filteredMeals = meals.filter((item) => item._id !== id);
            setMeals(filteredMeals);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        let skip =
            Number(searchParams.get("skip")) > 0
                ? Number(searchParams.get("skip")) - 1
                : 0;
        let limit =
            Number(searchParams.get("limit")) > 0
                ? Number(searchParams.get("limit"))
                : 10;
        let search = searchParams.get("search") || "";
        setFilters((prev) => ({ ...prev, skip, limit, searchInput: search }));
        fetchMeals({ skip, limit, searchInput: search });
    }, [searchParams]);
    return (
        <div>
            {" "}
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                {" "}
                <h1 className="font-[600] text-[15px] uppercase">Meals</h1>{" "}
                <div className="text-sm text-grayColor">
                    {" "}
                    <Link to="/" className="text-textColor">
                        {" "}
                        Dashboard{" "}
                    </Link>{" "}
                    <span>{">"} </span> <span>Meals</span>{" "}
                </div>{" "}
            </div>{" "}
            <div className="p-6">
                {" "}
                <div className="bg-white rounded shadow-sm">
                    {" "}
                    <div className="flex items-center justify-between border-b border-dashed p-4">
                        {" "}
                        <h1 className="font-medium">All Meals</h1>{" "}
                        <div className="flex items-center gap-[15px]">
                            {" "}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    let params = prevSearchParams();
                                    setSearchParams({
                                        ...params,
                                        search: filters.searchInput,
                                        skip: 0,
                                    });
                                }}
                                className="flex items-center gap-[10px]"
                            >
                                {" "}
                                <input
                                    type="text"
                                    placeholder="Search here..."
                                    value={filters.searchInput}
                                    onChange={(e) =>
                                        setFilters((prev) => ({
                                            ...prev,
                                            searchInput: e.target.value,
                                        }))
                                    }
                                />{" "}
                                <button className="px-5">Search</button>{" "}
                            </form>{" "}
                            <Link to="/meals/add">
                                {" "}
                                <button className="w-[150px] bg-orange-500">
                                    {" "}
                                    + Add Meal{" "}
                                </button>{" "}
                            </Link>{" "}
                        </div>{" "}
                    </div>{" "}
                    {isLoading ? (
                        <PageLoader />
                    ) : meals?.length < 1 ? (
                        <div className="p-6 flex flex-col items-center">
                            {" "}
                            <span className="text-sm text-grayColor block mt-[6px]">
                                {" "}
                                Oops.. No Meals found{" "}
                            </span>{" "}
                        </div>
                    ) : (
                        <div>
                            {" "}
                            <table className="w-full">
                                {" "}
                                <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                    {" "}
                                    <tr>
                                        {" "}
                                        <th className="font-[500] p-3">
                                            {" "}
                                            Index{" "}
                                        </th>{" "}
                                        <th className="font-[500] p-3">
                                            {" "}
                                            Meal Name{" "}
                                        </th>{" "}
                                        <th className="font-[500] p-3">
                                            {" "}
                                            Adult Price{" "}
                                        </th>{" "}
                                        <th className="font-[500] p-3">
                                            {" "}
                                            Child Price{" "}
                                        </th>{" "}
                                        <th className="font-[500] p-3">
                                            {" "}
                                            Action{" "}
                                        </th>{" "}
                                    </tr>{" "}
                                </thead>{" "}
                                <tbody className="text-sm">
                                    {" "}
                                    {meals.map((meal, index) => (
                                        <tr
                                            key={meal._id}
                                            className="border-b border-tableBorderColor"
                                        >
                                            {" "}
                                            <td className="p-3">
                                                {" "}
                                                {filters.skip * filters.limit +
                                                    index +
                                                    1}{" "}
                                            </td>{" "}
                                            <td className="p-3">
                                                {" "}
                                                {meal.mealName}{" "}
                                            </td>{" "}
                                            <td className="p-3">
                                                {" "}
                                                {meal.adultPrice}{" "}
                                            </td>{" "}
                                            <td className="p-3">
                                                {" "}
                                                {meal.childPrice}{" "}
                                            </td>{" "}
                                            <td className="p-3">
                                                {" "}
                                                <div className="flex gap-[10px]">
                                                    {" "}
                                                    <Link
                                                        to={`/meals/edit/${meal._id}`}
                                                    >
                                                        {" "}
                                                        <button className="h-auto bg-transparent text-green-600 text-xl">
                                                            {" "}
                                                            <BiEditAlt />{" "}
                                                        </button>{" "}
                                                    </Link>{" "}
                                                    <button
                                                        className="h-auto bg-transparent text-red-600 text-xl"
                                                        onClick={() =>
                                                            deleteMeal(meal._id)
                                                        }
                                                    >
                                                        {" "}
                                                        <MdDelete />{" "}
                                                    </button>{" "}
                                                </div>{" "}
                                            </td>{" "}
                                        </tr>
                                    ))}{" "}
                                </tbody>{" "}
                            </table>{" "}
                            <div className="p-4">
                                {" "}
                                <Pagination
                                    limit={filters.limit}
                                    skip={filters.skip}
                                    total={filters.totalMeals}
                                    incOrDecSkip={(number) => {
                                        let params = prevSearchParams();
                                        setSearchParams({
                                            ...params,
                                            skip: filters.skip + number + 1,
                                        });
                                    }}
                                    updateSkip={(skip) => {
                                        let params = prevSearchParams();
                                        setSearchParams({
                                            ...params,
                                            skip: skip + 1,
                                        });
                                    }}
                                />{" "}
                            </div>{" "}
                        </div>
                    )}{" "}
                </div>{" "}
            </div>{" "}
        </div>
    );
}
