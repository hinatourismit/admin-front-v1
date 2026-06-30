import React from "react";

const Info = ({ info }) => {
    return (
        <div className="flex items-start gap-2 rounded-md bg-blue-50 border border-blue-200 px-3 py-2 text-sm text-blue-800">
            <span className="mt-0.5">ℹ️</span>
            <span>{info}</span>
        </div>
    );
};

export default Info;
