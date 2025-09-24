import { createSlice } from "@reduxjs/toolkit";

export type ViewMode = 'grid' | 'list';

interface ViewModeState {
    currentView: ViewMode;
}

const initialState: ViewModeState = {
    currentView: 'grid', // Mặc định hiển thị dạng lưới
};

const viewModeSlice = createSlice({
    name: "viewMode",
    initialState,
    reducers: {
        toggleViewMode: (state) => {
            state.currentView = state.currentView === 'grid' ? 'list' : 'grid';
        },
        setGridView: (state) => {
            state.currentView = 'grid';
        },
        setListView: (state) => {
            state.currentView = 'list';
        },
        setViewMode: (state, action) => {
            state.currentView = action.payload;
        },
    },
});

export default viewModeSlice.reducer;
export const { toggleViewMode, setGridView, setListView, setViewMode } = viewModeSlice.actions;