import { createSlice, nanoid } from "@reduxjs/toolkit";

const toastSlice = createSlice({
    name: "toasts",
    initialState: [],
    reducers: {
        addToast: {
            reducer(state, action) {
                state.push(action.payload);
            },
            prepare(type, message) {
                return {
                    payload: {
                        id: nanoid(),
                        type,
                        message,
                    },
                };
            },
        },
        removeToast: (state, action) => {
            return state.filter((n) => n.id !== action.payload);
        },
    },
});

export const { addToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
