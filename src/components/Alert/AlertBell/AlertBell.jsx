import React, { useEffect, useRef, useState } from "react";
import { useAlerts } from "../../../hooks/useAlerts";
import { useSelector } from "react-redux";
import { FiX } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AlertBell() {
    const { jwtToken, admin } = useSelector((state) => state.admin);

    const me = admin || null;

    const { items, unread, markRead, markUnread } = useAlerts(me, jwtToken);
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();

    const panelRef = useRef(null);

    // 🔹 Close on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (panelRef.current && !panelRef.current.contains(event.target)) {
                setOpen(false);
            }
        }

        if (open) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [open]);

    return (
        <div className="relative" ref={panelRef}>
            <button
                onClick={() => setOpen((o) => !o)}
                className="relative bg-transparent"
            >
                🔔
                {unread > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full px-1">
                        {unread}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key="alert-panel" // This key is crucial for AnimatePresence
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, top: 50 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-96 bg-white border rounded shadow-lg z-20"
                    >
                        {/* Fixed Header */}
                        <div className="p-3 flex items-center justify-between border-b sticky top-0 bg-white z-10">
                            <span className="font-semibold">Notifications</span>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-gray-500 bg-transparent hover:text-black"
                            >
                                <FiX size={16} />
                            </button>
                        </div>
                        {/* Scrollable Content */}
                        <div className="max-h-96 overflow-y-auto">
                            {items.length === 0 ? (
                                <div className="p-3 text-sm text-gray-500">
                                    No notifications
                                </div>
                            ) : (
                                items.map((n) => {
                                    const isUnread = !(n.readBy || []).includes(
                                        me._id
                                    );

                                    const detailUrl =
                                        n?.navigation?.detailPage?.replace(
                                            "{id}",
                                            n?.resource?.id
                                        );
                                    const [reference, ...rest] =
                                        n.message.split(" ");
                                    const restMessage = rest?.join(" ");
                                    return (
                                        <div
                                            onClick={() =>
                                                n?.navigation?.listPage &&
                                                navigate(n.navigation.listPage)
                                            }
                                            key={n._id}
                                            className={`p-3 border-b hover:bg-gray-100 transition-colors duration-200 ${
                                                isUnread
                                                    ? "bg-blue-50"
                                                    : "bg-gray-50"
                                            }`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <div
                                                    className={`text-sm ${
                                                        isUnread
                                                            ? "font-semibold"
                                                            : "font-normal"
                                                    }`}
                                                >
                                                    {n.title || n.type}
                                                </div>

                                                <button
                                                    className="h-0 bg-transparent font-light text-xs text-blue-600 hover:underline"
                                                    onClick={() =>
                                                        (isUnread
                                                            ? markRead
                                                            : markUnread)(n._id)
                                                    }
                                                >
                                                    {isUnread
                                                        ? "Mark read"
                                                        : "Mark Unread"}
                                                </button>
                                            </div>
                                            <div className="text-xs text-gray-700">
                                                <span
                                                    className={
                                                        n?.resource?.id &&
                                                        detailUrl
                                                            ? "hover:text-blue-500 hover:underline cursor-pointer"
                                                            : "text-gray-700"
                                                    }
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        n?.resource?.id &&
                                                            n?.navigation
                                                                ?.listPage &&
                                                            detailUrl &&
                                                            navigate(
                                                                `${
                                                                    n.navigation
                                                                        .listPage +
                                                                    detailUrl
                                                                }`
                                                            );
                                                    }}
                                                >
                                                    {reference}
                                                </span>{" "}
                                                {restMessage}
                                            </div>
                                            <div className="text-[10px] text-gray-500">
                                                {new Date(
                                                    n.createdAt
                                                ).toLocaleString()}
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
