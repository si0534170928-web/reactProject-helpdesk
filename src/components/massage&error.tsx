import { Snackbar, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import  type { RootState } from '../store/store';
import { hideNotification } from '../store/UiSlice';

const MessageAndError = () => {
    const dispatch = useDispatch();
    const notification = useSelector((state: RootState) => state.uislice.notification);

    const handleClose = (_?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') return;
        dispatch(hideNotification());
    };

    if (!notification) return null;

    return (
        <Snackbar 
            open={Boolean(notification)} 
            autoHideDuration={6000} 
            onClose={handleClose}
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
            <Alert 
                onClose={handleClose} 
                severity={notification.severity} 
                variant="filled"
                sx={{ width: '100%' }}
            >
                {notification.message}
            </Alert>
        </Snackbar>
    );
};

export default MessageAndError;