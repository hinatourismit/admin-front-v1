import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"

import axios from "../../axios"
import { BtnLoader, PageLoader } from "../../components"

export default function OtherDestinationSettingsPage() {
    const [data, setData] = useState({
        whatsappNumber: "",
        email: "",
    })
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isPageLoading, setIsPageLoading] = useState(true)

    const { jwtToken } = useSelector((state) => state.admin)

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value }
        })
    }

    const fetchDetails = async () => {
        try {
            setIsPageLoading(true)

            const response = await axios.get("/other-destinations/settings", {
                headers: { Authorization: `Bearer ${jwtToken}` },
            })
            setData({
                whatsappNumber: response?.data?.whatsappNumber,
                email: response?.data?.email,
            })
            setIsPageLoading(false)
        } catch (err) {
            setIsPageLoading(false)
            console.log(err)
        }
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            setError("")
            setIsLoading(true)

            await axios.patch(`/other-destinations/settings`, data, {
                headers: { Authorization: `Bearer ${jwtToken}` },
            })

            setIsLoading(false)
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again",
            )
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchDetails()
    }, [])

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Other Destination - Contact Details
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Other Destination </span>
                    <span>{">"} </span>
                    <span>Settings </span>
                    <span>{">"} </span>
                    <span>Contact Details</span>
                </div>
            </div>

            {isPageLoading ? (
                <PageLoader />
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded p-6 shadow-sm">
                        <form action="" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label htmlFor="">Whatsapp Number</label>
                                    <input
                                        type="text"
                                        placeholder="Enter Whatsapp Number"
                                        value={data.whatsappNumber || ""}
                                        name="whatsappNumber"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Enter Email"
                                        value={data.email || ""}
                                        name="email"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            {error && (
                                <span className="text-sm block text-red-500 mt-2">
                                    {error}
                                </span>
                            )}
                            <div className="mt-4 flex items-center justify-end gap-[12px]">
                                <button className="w-[100px]">
                                    {isLoading ? <BtnLoader /> : "Update"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
