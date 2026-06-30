import { useEffect, useState } from "react";
import { FaHotel, FaMoneyBillWave, FaSpinner } from "react-icons/fa";

function LoadingStatus() {
    const [status, setStatus] = useState(0);

    useEffect(() => {
        const steps = [0, 1, 2];
        let i = 0;
        const interval = setInterval(() => {
            if (i < steps.length - 1) {
                i++;
                setStatus(i);
            }
        }, 2000); // change step every 2s

        return () => clearInterval(interval);
    }, []);

    const steps = [
        {
            label: "Loading...",
            icon: <FaSpinner className="animate-spin text-blue-500 text-2xl" />,
        },
        {
            label: "Checking availability...",
            icon: <FaHotel className="text-green-500 text-2xl animate-pulse" />,
        },
        {
            label: "Calculating rates...",
            icon: (
                <FaMoneyBillWave className="text-yellow-500 text-2xl animate-bounce" />
            ),
        },
    ];

    return (
        <div className="flex flex-col items-center justify-center py-10 space-y-3 text-gray-700">
            <div className="flex flex-col items-center">
                {steps[status].icon}
                <p className="mt-3 text-sm font-medium">
                    {steps[status].label}
                </p>
            </div>

            {/* optional: show progress dots */}
            <div className="flex space-x-2">
                {steps.map((_, idx) => (
                    <span
                        key={idx}
                        className={`w-2 h-2 rounded-full ${
                            idx <= status ? "bg-blue-500" : "bg-gray-300"
                        }`}
                    ></span>
                ))}
            </div>
        </div>
    );
}

export default LoadingStatus;
