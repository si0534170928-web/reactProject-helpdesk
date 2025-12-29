import { useDispatch, useSelector,type TypedUseSelectorHook } from 'react-redux';
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";
import ticketsReducer from "./ticketsSlice";
import metadataReducer from "./MetaDataSlice";
import { errorMiddleware } from '../middlewares/errorMiddleWare';
import UiSliceReducer from "./UiSlice";
import userSliceReducer from './UserSlice';
import CommentsSliceReducer from './commentsSlice';
export const store=configureStore({
    reducer:{
        auth:authReducer,
        tickets:ticketsReducer,
        metadata:metadataReducer,
        uislice:UiSliceReducer,
        agents:userSliceReducer,
        comments:CommentsSliceReducer
    },
middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(errorMiddleware)        

    }
)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;