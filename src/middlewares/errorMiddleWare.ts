import { isRejectedWithValue,type Middleware } from '@reduxjs/toolkit';
import { showNotification } from '../store/UiSlice';

interface ErrorPayload {
    message?: string;
}

export const errorMiddleware: Middleware = (store) => (next) => (action) => {
    if (isRejectedWithValue(action)) {
        const payload = action.payload as ErrorPayload;
        const errorMessage = payload?.message || action.error?.message || 'An unexpected error occurred';

        store.dispatch(
            showNotification({
                message: errorMessage,
                severity: 'error',
            })
        );
    }

    return next(action);
};