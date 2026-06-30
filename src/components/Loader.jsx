import React from "react";

const Loader = ({ size = 20, color = "#3b82f6" }) => {
    return (
        <div
            className="animate-spin rounded-full border-2"
            style={{
                width: size,
                height: size,
                borderColor: color,
                borderRightColor: "transparent",
            }}
        />
    );
};

export default Loader;
