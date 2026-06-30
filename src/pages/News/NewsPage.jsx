import React, { useEffect, useState } from "react";
import { BiEditAlt } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

import axios from "../../axios";
import { PageLoader, Pagination } from "../../components";
import { config } from "../../constants";

export default function NewsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [news, setNews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        skip: 0,
        limit: 10,
        totalNews: 0,
    });

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchNews = async ({ skip } = {}) => {
        try {
            setIsLoading(true);
            const finalSkip = skip ?? filters.skip; 

            const response = await axios.get(
                `/news/all?skip=${finalSkip}&limit=${filters?.limit}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                }
            );

            const { news, totalNews } = response.data;

            setNews(news);
            setFilters((prev) => {
                return { ...prev, totalNews: totalNews };
            });
            setIsLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    const deleteNews = async (id) => {
        try {
            const isConfirm = window.confirm("Are you sure to delete?");
            if (isConfirm) {
                await axios.delete(`/news/delete/${id}`, {
                    headers: { authorization: `Bearer ${jwtToken}` },
                });
                const filteredNews = news.filter((news) => news._id !== id);
                setNews(filteredNews );
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
    const skipFromUrl = Number(searchParams.get("skip")) || 0;
    setFilters((prev) => ({ ...prev, skip: skipFromUrl }));
    fetchNews({ skip: skipFromUrl });
    }, [searchParams]); 

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">News</h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>News</span>
                </div>
            </div>

            {isLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">All News</h1>
                            <Link to="add">
                                <button className="px-3">+ Add News</button>
                            </Link>
                        </div>
                        {news?.length < 1 ? (
                            <div className="p-6 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No News found
                                </span>
                            </div>
                        ) : (
                            <div>
                                <table className="w-full">
                                    <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                        <tr>
                                            <th className="font-[500] p-3">
                                                Title
                                            </th>
                                            <th className="font-[500] p-3">
                                                Category
                                            </th>
                                            <th className="font-[500] p-3">
                                                News date
                                            </th>
                                            <th className="font-[500] p-3">
                                                Tags
                                            </th>
                                            <th className="font-[500] p-3">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {news?.map((news, index) => {
                                            return (
                                                <tr
                                                    key={index}
                                                    className="border-b border-tableBorderColor"
                                                >
                                                    <td className="p-3">
                                                        <div className="flex items-center gap-[10px]">
                                                            <img
                                                                src={
                                                                    config.SERVER_URL +
                                                                    news?.thumbnail
                                                                }
                                                                alt=""
                                                                className="w-[40px] rounded max-h-[40px]"
                                                            />
                                                            <span>
                                                                {news?.title}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="p-3 capitalize">
                                                        {news?.category
                                                            ?.categoryName ||
                                                            "N/A"}
                                                    </td>
                                                    <td className="p-3 capitalize">
                                                        {news?.newsDate
                                                            ? new Date(
                                                                  news.newsDate,
                                                              )
                                                                  .toISOString()
                                                                  .substring(
                                                                      0,
                                                                      10,
                                                                  )
                                                            : "N/A"}
                                                    </td>
                                                    <td className="p-3">
                                                        <div className="flex flex-wrap gap-[10px]">
                                                            {news?.tags?.map(
                                                                (
                                                                    tag,
                                                                    index,
                                                                ) => {
                                                                    return (
                                                                        <span
                                                                            key={
                                                                                index
                                                                            }
                                                                            className="bg-[#f3f3f9] px-2 py-1 rounded"
                                                                        >
                                                                            {
                                                                                tag
                                                                            }
                                                                        </span>
                                                                    );
                                                                },
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="p-3">
                                                        <div className="flex gap-[10px]">
                                                            <button
                                                                className="h-auto bg-transparent text-red-500 text-xl"
                                                                onClick={() =>
                                                                    deleteNews(
                                                                        news?._id,
                                                                    )
                                                                }
                                                            >
                                                                <MdDelete />
                                                            </button>
                                                            <Link
                                                                to={`${news?._id}/edit`}
                                                            >
                                                                <button className="h-auto bg-transparent text-green-500 text-xl">
                                                                    <BiEditAlt />
                                                                </button>
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>

                                <div className="p-4">
                                    <Pagination
                                        limit={filters?.limit}
                                        skip={filters?.skip}
                                        total={filters?.totalNews}
                                        incOrDecSkip={(number) => {
                                            setSearchParams((prev) => {
                                                const params =
                                                    Object.fromEntries(
                                                        prev.entries(),
                                                    );
                                                return {
                                                    ...params,
                                                    skip: filters.skip + number,
                                                };
                                            });
                                        }}
                                        updateSkip={(skip) => {
                                            setSearchParams((prev) => {
                                                const params =
                                                    Object.fromEntries(
                                                        prev.entries(),
                                                    );
                                                return { ...params, skip };
                                            });
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
