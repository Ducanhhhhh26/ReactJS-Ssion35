import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/couterSlice";
import randomNumbersSlice from "../slices/randomNumbersSlice";
import themeSlice from "../slices/themeSlice";
import viewModeSlice from "../slices/viewModeSlice";
import menuSlice from "../slices/menuSlice";
import favoritesSlice from "../slices/favoritesSlice";

export const store = configureStore({
    reducer: {
        counter: counterSlice,
        randomNumbers: randomNumbersSlice,
        theme: themeSlice,
        viewMode: viewModeSlice,
        menu: menuSlice,
        favorites: favoritesSlice,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;