import React, { useRef, useState } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { BtnLoader } from "../../../components";
import { useHandleClickOutside } from "../../../hooks";
import axios from "../../../axios";

export default function AddBoardTypeModal({
    setIsAddBoardTypeModal,
    selectedBoardType,
    setBoardTypes,
    showSubNames,
}) {
    const [data, setData] = useState({
        boardName: "",
        boardShortName: "",
        subNames: showSubNames ? "" : [],
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const wrapperRef = useRef();
    useHandleClickOutside(wrapperRef, () => setIsAddBoardTypeModal(false));
    const { jwtToken } = useSelector((state) => state.admin);
    const { id } = useParams();

    const handleChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.value };
        });
    };

    const handleCheckBoxChange = (e) => {
        setData((prev) => {
            return { ...prev, [e.target.name]: e.target.checked };
        });
    };

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setIsLoading(true);
            setError("");

            let fieldValues = { ...data };

            if (showSubNames) {
                const subNames = [
                    ...((selectedBoardType?.subNames &&
                        selectedBoardType?.subNames) ||
                        []),
                ];
                subNames.push(fieldValues.subNames);

                delete fieldValues.boardName;
                delete fieldValues.boardShortName;
                fieldValues.subNames = subNames;
            }

            const response = await axios.post(
                "/hotels/board-types/add" +
                    `?isForSubNames=${showSubNames}&boardId=${selectedBoardType?._id}`,
                { ...fieldValues, hotelId: id },
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setIsLoading(false);
            setBoardTypes((prev) => {
                return [response.data, ...prev];
            });
            if (showSubNames) {
                selectedBoardType.subNames = response.data?.subNames;
            }
            setIsAddBoardTypeModal(false);
        } catch (err) {
            setError(
                err?.response?.data?.error || "Something went wrong, Try again"
            );
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
            <div
                ref={wrapperRef}
                className="bg-[#fff] w-full max-h-[90vh] max-w-[500px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="font-medium">
                        {!showSubNames ? "Add Board" : "Add  Board Sub Name"}
                    </h2>
                    <button
                        className="h-auto bg-transparent text-textColor text-xl"
                        onClick={() => setIsAddBoardTypeModal(false)}
                    >
                        <MdClose />
                    </button>
                </div>
                <div className="p-4">
                    <form onSubmit={handleSubmit}>
                        {!showSubNames ? (
                            <>
                                {" "}
                                <div>
                                    <label htmlFor="">Board Name *</label>
                                    <input
                                        type="text"
                                        name="boardName"
                                        value={data.boardName || ""}
                                        onChange={handleChange}
                                        placeholder="Ex: Half Board"
                                        required
                                    />
                                </div>
                                <div className="mt-4">
                                    <label htmlFor="">Board Short Name *</label>
                                    <input
                                        type="text"
                                        name="boardShortName"
                                        value={data.boardShortName || ""}
                                        onChange={handleChange}
                                        placeholder="Ex: HB"
                                        required
                                    />
                                </div>
                            </>
                        ) : (
                            <div>
                                {" "}
                                <label htmlFor="">Sub Name *</label>
                                <input
                                    type="text"
                                    name="subNames"
                                    value={data.subNames || ""}
                                    onChange={handleChange}
                                    required
                                    placeholder="Ex: Half Board"
                                />
                            </div>
                        )}

                        {/* <div className="flex items-center justify-start mt-4 gap-3">
                            <input
                                type="checkbox"
                                name="isRoomOnly"
                                checked={data?.isRoomOnly}
                                onChange={handleCheckBoxChange}
                                className="w-[17px] h-[17px]"
                                id="isRoomOnly"
                            />
                            <label htmlFor="isRoomOnly" className="mb-0">
                                Is Room Only
                            </label>
                        </div> */}

                        {error && (
                            <span className="block mt-2 text-sm text-red-500">
                                {error}
                            </span>
                        )}
                        <div className="flex items-center justify-end mt-5">
                            <button className="w-[140px]">
                                {isLoading ? <BtnLoader /> : "Add"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
