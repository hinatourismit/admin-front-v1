import { store } from "../redux/store";
import { addToast } from "../redux/slices/toastSlice";

export const toast = {
    success: (msg) => store.dispatch(addToast("success", msg)),
    error: (msg) => store.dispatch(addToast("error", msg)),
    warning: (msg) => store.dispatch(addToast("warning", msg)),
    info: (msg) => store.dispatch(addToast("info", msg)),
};
