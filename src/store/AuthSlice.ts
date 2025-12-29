import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthResponse, User, userLoginData, userRegistureData } from "../types/types";
import { postUserRegister, postUserLogin, getCurrentUser } from "../services/register&loginService";
interface authState {
    user: null | User;
    token: null | string;
    isAuthenticated: boolean;
    isInitialized: boolean;
    loading?: boolean;
    error?: string | null;
}

const savedToken = localStorage.getItem('token');
const initialState: authState = {
    user: null,
    token: savedToken,
    isAuthenticated: false,
    isInitialized: false,
    loading: false,
    error: null
}
const setLoginState = (state: authState, action: PayloadAction<AuthResponse>) => {
    state.user = action.payload.user;
    state.token = action.payload.token;
    state.isAuthenticated = true;
    state.isInitialized = true;
    localStorage.setItem('token', action.payload.token);
};
export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async ({ name, email, password }: userRegistureData, { rejectWithValue }) => {
        try {
            return await postUserRegister(name, email, password);
        } catch (error: any) {
            return rejectWithValue({
                message: error.response?.data?.message || error.message || 'Failed to register user',
                status: error.response?.status
            });
        }
    }
)
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async ({ email, password }: userLoginData, { rejectWithValue }) => {
        try {
            return await postUserLogin(email, password);
        } catch (error: any) {
            return rejectWithValue({
                message: error.response?.data?.message || error.message || 'Login failed',
                status: error.response?.status
            });
        }
    }
)

export const verifyToken = createAsyncThunk(
    'auth/verifyToken',
    async (_, { rejectWithValue }) => {
        try {
            return await getCurrentUser();
        } catch (error: any) {
            return rejectWithValue({
                message: error.response?.data?.message || error.message || 'Token verification failed',
                status: error.response?.status
            });
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state: authState, action: PayloadAction<AuthResponse>) => { 
            setLoginState(state, action); 
        },
        logout: (state: authState) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.isInitialized = false;
            localStorage.removeItem('token');
        },
        clearAuthError: (state) => {
            state.error = null;
        },
        initializeAuth: (state) => {
            state.isInitialized = true;
        }
    },
    extraReducers: (builder) => {
        //register user
        builder.addCase(registerUser.pending, (state: authState) => {
            state.loading = true;
            state.error = null;
        }),

            builder.addCase(registerUser.rejected, (state: authState, action) => {
                state.loading = false;
                const errorMessage = (action.payload as any)?.message || action.error.message || 'Failed to register user';
                state.error = errorMessage;
            }),
            builder.addCase(registerUser.fulfilled, (state: authState, action: PayloadAction<AuthResponse>) => {
                setLoginState(state, action);
                state.loading = false;
            }),
            builder.addCase(loginUser.pending, (state: authState) => {
                state.loading = true;
                state.error = null;
            }),
            builder.addCase(loginUser.rejected, (state: authState, action) => {
                state.loading = false;
                const errorMessage = (action.payload as any)?.message || action.error.message || 'Failed to login user';
                state.error = errorMessage;
            }),
            builder.addCase(loginUser.fulfilled, (state: authState, action: PayloadAction<AuthResponse>) => {
                console.log("User received from server:", action.payload.user); // 👈 תוסיפי את זה
                setLoginState(state, action);
                state.loading = false;
            }),
            builder.addCase(verifyToken.pending, (state: authState) => {
                state.loading = true;
                state.error = null;
            }),
            builder.addCase(verifyToken.rejected, (state: authState, action) => {
                state.loading = false;
                state.isInitialized = true;
                // Token is invalid, clear it
                state.token = null;
                localStorage.removeItem('token');
                const errorMessage = (action.payload as any)?.message || action.error.message || 'Token verification failed';
                state.error = errorMessage;
            }),
            builder.addCase(verifyToken.fulfilled, (state: authState, action: PayloadAction<User>) => {
                state.user = action.payload;
                state.isAuthenticated = true;
                state.isInitialized = true;
                state.loading = false;
            });

    }
})
export const { loginSuccess, logout, clearAuthError, initializeAuth } = authSlice.actions;
export default authSlice.reducer;