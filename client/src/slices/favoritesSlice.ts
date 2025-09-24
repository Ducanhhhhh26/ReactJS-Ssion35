import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface User {
    id: number;
    userName: string;
    isFavorite: boolean;
}

interface FavoritesState {
    users: User[];
}

const initialState: FavoritesState = {
    users: [
        {
            id: 1,
            userName: 'Nguyễn Văn A',
            isFavorite: true
        },
        {
            id: 2,
            userName: 'Nguyễn Văn B',
            isFavorite: false
        },
        {
            id: 3,
            userName: 'Nguyễn Văn C',
            isFavorite: true
        },
        {
            id: 4,
            userName: 'Nguyễn Văn D',
            isFavorite: true
        }
    ]
};

const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<number>) => {
            const user = state.users.find(user => user.id === action.payload);
            if (user) {
                user.isFavorite = !user.isFavorite;
            }
        },
        addUser: (state, action: PayloadAction<{ userName: string }>) => {
            const newUser: User = {
                id: Math.max(...state.users.map(u => u.id), 0) + 1,
                userName: action.payload.userName,
                isFavorite: false
            };
            state.users.push(newUser);
        },
        removeUser: (state, action: PayloadAction<number>) => {
            state.users = state.users.filter(user => user.id !== action.payload);
        },
        setFavorite: (state, action: PayloadAction<{ id: number; isFavorite: boolean }>) => {
            const user = state.users.find(user => user.id === action.payload.id);
            if (user) {
                user.isFavorite = action.payload.isFavorite;
            }
        }
    }
});

export const { toggleFavorite, addUser, removeUser, setFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;