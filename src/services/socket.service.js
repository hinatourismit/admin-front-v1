// import { io } from "socket.io-client";
// import { config } from "../constants";

// let socket = null;

// export function initSocket({ adminId, roleIds }) {
//     // Always reset socket when initializing for new user
//     if (socket) {
//         socket.disconnect();
//         socket = null;
//     }

//     socket = io(config.SERVER_URL || "http://localhost:8189", {
//         transports: ["websocket", "polling"],
//     });

//     socket.on("connect", () => {
//         console.log("✅ Connected to WebSocket server");
//         socket.emit("session:init", { adminId, roleIds });
//     });

//     socket.on("disconnect", () => {
//         console.log("❌ Disconnected from WebSocket server");
//     });

//     return socket;
// }

// export function getSocket() {
//     return socket;
// }

// export function closeSocket() {
//     if (socket) {
//         socket.disconnect();
//         socket = null;
//     }
// }
