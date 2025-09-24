import { createSlice } from "@reduxjs/toolkit";

interface MenuState {
    isCollapsed: boolean;
    activeItem: string | null;
}

const initialState: MenuState = {
    isCollapsed: false, // Mặc định menu mở rộng
    activeItem: null, // Item được chọn hiện tại
};

const menuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {
        toggleMenu: (state) => {
            state.isCollapsed = !state.isCollapsed;
        },
        expandMenu: (state) => {
            state.isCollapsed = false;
        },
        collapseMenu: (state) => {
            state.isCollapsed = true;
        },
        setActiveItem: (state, action) => {
            state.activeItem = action.payload;
        },
        clearActiveItem: (state) => {
            state.activeItem = null;
        },
    },
});

export default menuSlice.reducer;
export const {
    toggleMenu,
    expandMenu,
    collapseMenu,
    setActiveItem,
    clearActiveItem
} = menuSlice.actions;