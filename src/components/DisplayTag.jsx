import React from "react";
import { MdClose } from "react-icons/md";

function DisplayTag({
    data,
    arrayItems,
    removeFunction,
    product,
    displayName = "name",
}) {
    console.log(data, arrayItems, removeFunction);
    return (
        <div className="flex items-center gap-[10px] flex-wrap mt-2">
            {data?.map((item, index) => {
                return (
                    <span
                        key={index}
                        className="bg-[#f3f6f9] rounded px-2 py-1 text-sm flex items-center gap-[10px]"
                    >
                        <span className="capitalize">
                            {
                                arrayItems?.find((adm) => adm?._id === item)?.[
                                    displayName
                                ]
                            }
                        </span>

                        <span
                            className="text-base cursor-pointer text-red-500"
                            onClick={() => {
                                removeFunction(product, index);
                            }}
                        >
                            <MdClose />
                        </span>
                    </span>
                );
            })}
        </div>
    );
}

export default DisplayTag;
