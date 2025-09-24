import { createSlice } from "@reduxjs/toolkit";

interface RandomNumbersState {
    numbers: number[];
    isGenerating: boolean;
}

const initialState: RandomNumbersState = {
    numbers: [],
    isGenerating: false
};

const randomNumbersSlice = createSlice({
    name: "randomNumbers",
    initialState,
    reducers: {
        clearNumbers: (state) => {
            state.numbers = [];
        },
        addRandomNumber: (state) => {
            const min = 1;
            const max = 100;
            const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
            state.numbers.push(randomNum);
        },


    }
});

export default randomNumbersSlice.reducer;
export const {
    clearNumbers,
    addRandomNumber,
} = randomNumbersSlice.actions;