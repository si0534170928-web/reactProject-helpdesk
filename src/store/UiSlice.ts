import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface NotificationPayload {
    message: string;
    severity: 'error' | 'success' | 'info' | 'warning';
}

interface UIState {
    notification: NotificationPayload | null;
}

const initialState: UIState = {
    notification: null,
};

const UiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        showNotification: (state, action: PayloadAction<NotificationPayload>) => {
            state.notification = action.payload;
        },
        hideNotification: (state) => {
            state.notification = null;
        },
    },
});

export const { showNotification, hideNotification } = UiSlice.actions;
export default UiSlice.reducer;