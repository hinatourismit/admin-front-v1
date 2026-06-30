import { useEffect } from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "../../axios";
import { toast } from "../../utils/toast";
import { BtnLoader } from "../../components";

export default function ApiOutInfoPage() {
    const { id } = useParams();

    const { jwtToken } = useSelector((state) => state.admin);

    const [apiOutInfo, setApiOutInfo] = useState({
        apiKey: "",
        attraction: {
            eTicket: false,
        },
        webhook_details: {
            webHookCallBackUrl: "",
        },
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isApiKeyLoading, setIsApiKetLoading] = useState(true);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        const fieldValue = type === "checkbox" ? checked : value;

        setApiOutInfo((prev) => {
            const keys = name.split(".");

            if (keys.length === 1) {
                return {
                    ...prev,
                    [name]: fieldValue,
                };
            }

            return {
                ...prev,
                [keys[0]]: {
                    ...prev[keys[0]],
                    [keys[1]]: fieldValue,
                },
            };
        });
    };

    const fethApiOutInfo = async () => {
        try {
            const response = await axios.get(
                `/resellers/apiout/details/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setApiOutInfo({
                ...response?.data?.apiOutInfo,
                webhook_details: {
                    webHookCallBackUrl:
                        response?.data?.apiOutInfo?.webhook_details
                            ?.webHookCallBackUrl || "",
                },
                attraction: {
                    eTicket:
                        response?.data?.apiOutInfo?.attraction?.eTicket ||
                        false,
                },
            });
            setIsApiKetLoading(false);
        } catch (err) {
            console.log(err);
            setIsApiKetLoading(false);
        }
    };

    useEffect(() => {
        fethApiOutInfo();
    }, [id]);

    const generateApiKey = async () => {
        try {
            setIsApiKetLoading(true);

            const response = await axios.get(
                `/resellers/apiout/api-key/generate/${id}`,
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );

            setApiOutInfo((prev) => ({
                ...prev,
                apiKey: response?.data?.apiKey,
            }));
        } catch (err) {
            console.log(err);
        } finally {
            setIsApiKetLoading(false);
        }
    };

    const updateApiOutInfo = async () => {
        try {
            setIsLoading(true);

            const response = await axios.patch(
                `/resellers/apiout/details/${id}`,
                {
                    apiOutInfo: {
                        webhook_details: apiOutInfo.webhook_details,
                        attraction: apiOutInfo.attraction,
                    },
                },
                {
                    headers: { authorization: `Bearer ${jwtToken}` },
                },
            );
            setApiOutInfo({
                ...response?.data?.apiOutInfo,
                webhook_details: {
                    webHookCallBackUrl:
                        response?.data?.apiOutInfo?.webhook_details
                            ?.webHookCallBackUrl || "",
                },
                attraction: {
                    eTicket:
                        response?.data?.apiOutInfo?.attraction?.eTicket ||
                        false,
                },
            });
        } catch (err) {
            console.log("error is ", err);
            toast.error(err?.response?.data?.error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4">
            <div className="">
                <div className="grid grid-cols-2 gap-10 p-5">
                    <div>
                        <label htmlFor="">Api Key</label>
                        <div className="flex gap-2">
                            {" "}
                            <div>
                                <input
                                    type="text"
                                    name="apiKey"
                                    value={apiOutInfo?.apiKey || ""}
                                    className="w-[200px] h-[40px]"
                                    disabled={true}
                                    placeholder="Api Key"
                                ></input>{" "}
                            </div>
                            <div className="flex justify-between">
                                <button
                                    className="w-[150px]"
                                    onClick={generateApiKey}
                                    disabled={isApiKeyLoading}
                                >
                                    {isApiKeyLoading ? (
                                        <BtnLoader />
                                    ) : apiOutInfo?.apiKey ? (
                                        "Refresh Api Key"
                                    ) : (
                                        "Generate Api Key"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label>Web Hook Url</label>

                        <div className="flex gap-2">
                            <div>
                                <input
                                    type="text"
                                    name="webhook_details.webHookCallBackUrl"
                                    value={
                                        apiOutInfo?.webhook_details
                                            ?.webHookCallBackUrl || ""
                                    }
                                    onChange={handleChange}
                                    className="w-[300px] h-[40px] px-2"
                                    placeholder="Enter Web Hook Url"
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="font-medium">Attraction</label>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="attraction.eTicket"
                                checked={
                                    apiOutInfo?.attraction?.eTicket || false
                                }
                                onChange={handleChange}
                                className="w-3"
                            />
                            <label className="text-sm m-0">
                                Enable E-Ticket
                            </label>
                        </div>
                        {/* <div className="flex gap-2">
                            <div>
                                <input
                                    type="checkbox"
                                    name="attraction.eTicket"
                                    checked={
                                        apiOutInfo?.attraction?.eTicket || false
                                    }
                                    onChange={handleChange}
                                />
                            </div>
                        </div> */}
                    </div>
                    {/* <div>
                        <div>
                            <input
                                type="text"
                                name="apiKey"
                                value={selectedProfile || ""}
                                // onChange={handleChange}
                                className="w-[200px] h-[40px]"
                                disabled={true}
                            ></input>{" "}
                        </div>
                        <div className="flex justify-between">
                            <button
                                className="w-[150px]"
                                // onClick={() => setIsProfileOpen(true)}
                            >
                                Change Market{" "}
                            </button>
                        </div>
                    </div> */}
                </div>

                <div className="flex justify-end">
                    <button
                        className="w-[170px]"
                        onClick={updateApiOutInfo}
                        disabled={isLoading}
                    >
                        {isLoading ? <BtnLoader /> : " Update"}
                    </button>
                </div>
            </div>
        </div>
    );
}
