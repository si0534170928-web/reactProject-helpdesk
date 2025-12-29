import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getStatuses, getPriorities } from "../services/status&priorityService";

interface Status { id: number; name: string; }
interface Priority { id: number; name: string; }

interface metadataState {
    statuses: Status[];
    priorities: Priority[];
    loadingStatuses: boolean;
    loadingPriorities: boolean;
    error: string | null;
}

const initialState: metadataState = {
    statuses: [],
    priorities: [],
    loadingStatuses: false,
    loadingPriorities: false,
    error: null
}

export const fetchStatuses = createAsyncThunk(
    'metadata/fetchStatuses',
    async (): Promise<Status[]> => {
        return await getStatuses();
    },
    {
        condition: (_, { getState }) => {
            const { metadata }: any = getState();
            if (metadata.statuses.length > 0 || metadata.loadingStatuses) {
                return false;
            }
        }
    }
)

export const fetchPriorities = createAsyncThunk(
    'metadata/fetchPriorities',
    async (): Promise<Priority[]> => {
        return await getPriorities();
    },
    {
        condition: (_, { getState }) => {
            const { metadata }: any = getState();
            if (metadata.priorities.length > 0 || metadata.loadingPriorities) {
                return false;
            }
        }
    }
)

const metadataSlice = createSlice({
    name: 'metadata',
    initialState,
    reducers: {
        clearMetadataError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchStatuses.pending, (state) => {
            state.loadingStatuses = true;
            state.error = null;
        });
        builder.addCase(fetchStatuses.rejected, (state, action) => {
            state.loadingStatuses = false;
            state.error = action.error.message || 'Failed to fetch statuses';
        });
        builder.addCase(fetchStatuses.fulfilled, (state, action: PayloadAction<Status[]>) => {
            state.statuses = action.payload;
            state.loadingStatuses = false;
        });

        builder.addCase(fetchPriorities.pending, (state) => {
            state.loadingPriorities = true;
            state.error = null;
        });
        builder.addCase(fetchPriorities.rejected, (state, action) => {
            state.loadingPriorities = false;
            state.error = action.error.message || 'Failed to fetch priorities';
        });
        builder.addCase(fetchPriorities.fulfilled, (state, action: PayloadAction<Priority[]>) => {
            state.priorities = action.payload;
            state.loadingPriorities = false;
        });
    }
})

export const { clearMetadataError } = metadataSlice.actions;
export default metadataSlice.reducer;