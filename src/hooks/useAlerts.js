import { useEffect, useState } from "react";
// import { initSocket, getSocket, closeSocket } from "../services/socket.service";
import axios from "../axios";
import { toast } from "../utils/toast";

export function useAlerts(me, jwtToken) {
    const [items, setItems] = useState([]);
    const [unread, setUnread] = useState(0);

    useEffect(() => {
        if (!me) {
            // reset state if logged out
            setItems([]);
            setUnread(0);
            // closeSocket();
            return;
        }

        // load existing from API
        axios
            .get("/alert/all", {
                headers: { authorization: `Bearer ${jwtToken}` },
            })
            .then((res) => {
                setItems(res.data);
                const unreadCount = res.data.filter(
                    (n) => !(n.readBy || []).includes(me._id)
                ).length;
                setUnread(unreadCount);
            });

        // const socket = initSocket({
        //     adminId: me._id,
        //     roleIds: me.roles.map((r) => r._id),
        // });

        // const onNotif = (notif) => {
        //     console.log("Received notification:", notif);

        //     setItems((prev) => {
        //         const newItems = [notif, ...prev];
        //         const unreadCount = newItems.filter(
        //             (n) => !(n.readBy || []).includes(me._id)
        //         ).length;
        //         setUnread(unreadCount);
        //         return newItems;
        //     });

        //     toast.info(`🔔 ${notif.title}: ${notif.message}`);
        // };

        // socket.on("notification", onNotif);

        // return () => {
        //     socket.off("notification", onNotif);
        // };
    }, [me, jwtToken]);

    const markRead = async (id) => {
        await axios.patch(
            `/alert/${id}/read`,
            {},
            { headers: { authorization: `Bearer ${jwtToken}` } }
        );
        setItems((prev) =>
            prev.map((n) =>
                n._id === id
                    ? { ...n, readBy: [...(n.readBy || []), me._id] }
                    : n
            )
        );
        setUnread((u) => Math.max(0, u - 1));
    };

    const markUnread = async (id) => {
        await axios.patch(
            `/alert/${id}/unread`,
            {},
            { headers: { authorization: `Bearer ${jwtToken}` } }
        );

        setItems((prev) =>
            prev.map((n) =>
                n._id === id
                    ? {
                          ...n,
                          readBy: (n.readBy || []).filter(
                              (uid) => uid !== me._id
                          ),
                      }
                    : n
            )
        );

        setUnread((u) => u + 1);
    };

    return { items, unread, markRead, markUnread };
}
