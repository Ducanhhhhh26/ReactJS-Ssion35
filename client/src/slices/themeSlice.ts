import { createSlice } from "@reduxjs/toolkit";

interface ThemeState {
    isDark: boolean;
}

const initialState: ThemeState = {
    isDark: false,
};

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.isDark = !state.isDark;
        },
        setLightTheme: (state) => {
            state.isDark = false;
        },
        setDarkTheme: (state) => {
            state.isDark = true;
        },
    },
});

export default themeSlice.reducer;
export const { toggleTheme, setLightTheme, setDarkTheme } = themeSlice.actions;