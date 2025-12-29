import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { CreateUserAdmin, User } from "../types/types";
// הנחה שהפונקציות שסיפקת מיוצאות מקובץ שירות בשם userService
import { getUsers, addUser } from "../services/userService";

interface UsersState {
    agents: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UsersState = {
    agents: [],
    loading: false,
    error: null,
};

export const fetchAgents = createAsyncThunk<User[], void, { rejectValue: { message: string } }>(
    'users/fetchAgents',
    async (_, { rejectWithValue }) => {
        try {
            const allUsers = await getUsers();
            return allUsers.filter(user => user.role === 'agent');
        } catch (err: any) {
            return rejectWithValue(err.response?.data || { message: 'Failed to fetch users' });
        }
    }
);

export const createNewUser = createAsyncThunk<User, CreateUserAdmin, { rejectValue: { message: string } }>(
    'users/createNewUser',
    async (userData, { rejectWithValue }) => {
        try {
            const newUser = await addUser(userData);
            return newUser;
        } catch (err: any) {
            return rejectWithValue(err.response?.data || { message: 'Failed to add user' });
        }
    }
);

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAgents.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAgents.fulfilled, (state, action: PayloadAction<User[]>) => {
                state.loading = false;
                state.agents = action.payload;
            })
            .addCase(fetchAgents.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Something went wrong';
            })
            .addCase(createNewUser.fulfilled, (state, action: PayloadAction<User>) => {
                if (action.payload.role === 'agent') {
                    state.agents.push(action.payload);
                }
            });
    },
});

export default usersSlice.reducer;