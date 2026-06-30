// components/ToastList.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import {
    FiCheckCircle,
    FiInfo,
    FiAlertTriangle,
    FiXCircle,
    FiX,
} from "react-icons/fi";
import { removeToast } from "../../redux/slices/toastSlice";
import { useEffect } from "react";

const typeStyles = {
    success: {
        icon: <FiCheckCircle className="text-green-500" size={20} />,
        bg: "bg-green-100 border-green-400 text-green-700",
    },
    error: {
        icon: <FiXCircle className="text-red-500" size={20} />,
        bg: "bg-red-100 border-red-400 text-red-700",
    },
    warning: {
        icon: <FiAlertTriangle className="text-yellow-500" size={20} />,
        bg: "bg-yellow-100 border-yellow-400 text-yellow-700",
    },
    info: {
        icon: <FiInfo className="text-blue-500" size={20} />,
        bg: "bg-blue-100 border-blue-400 text-blue-700",
    },
};

export default function ToastList() {
    const toasts = useSelector((state) => state.toasts);
    const dispatch = useDispatch();

    // Auto remove each after 4s
    useEffect(() => {
        toasts.forEach((n) => {
            const timer = setTimeout(() => {
                dispatch(removeToast(n.id));
            }, 4000);
            return () => clearTimeout(timer);
        });
    }, [toasts, dispatch]);

    return (
        <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 w-80">
            <AnimatePresence>
                {toasts.map(({ id, type, message }) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.2 }}
                        className={`flex items-center gap-3 border rounded-xl shadow-lg px-3 p-2 ${typeStyles[type].bg}`}
                    >
                        {typeStyles[type].icon}
                        <span className="flex-1 text-sm font-medium">
                            {message}
                        </span>
                        <button
                            onClick={() => dispatch(removeToast(id))}
                            className="text-gray-500 bg-transparent hover:text-black"
                        >
                            <FiX size={16} />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
