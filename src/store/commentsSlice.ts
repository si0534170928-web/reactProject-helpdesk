import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Comment, CommentCreate } from "../types/types";
import { getTicketComments, addCommentToTicket as serviceAddCommet } from "../services/commentService";

interface CommentsState {
    byTicketId: Record<number, Comment[]>;
    loading: Record<number, boolean>;
    error: string | null;
}

const initialState: CommentsState = {
    byTicketId: {},
    loading: {},
    error: null,
};

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchCommentsByTicket = createAsyncThunk<{ticketId: number, comments: Comment[]}, number, { rejectValue: { message: string } }>(
    'comments/fetchCommentsByTicket',
    async (ticketId, { rejectWithValue }) => {
        try {
            await wait(1500); // 1.5 seconds to showcase comment skeleton animation
            const comments = await getTicketComments(ticketId);
            return { ticketId, comments };
        } catch (err: any) {
            return rejectWithValue({
                message: err.response?.data?.message || err.message || 'Failed to fetch comments'
            });
        
    }}
);

export const addCommentToTicket = createAsyncThunk<{ticketId: number, comment: Comment}, CommentCreate, { rejectValue: { message: string } }>(
    'comments/addCommentToTicket',
    async (newComment: CommentCreate, { rejectWithValue }) => { 
        try {
            await wait(800); // Short delay for adding comments
            const comment = await serviceAddCommet(newComment.ticket_id, newComment.content);
            return { ticketId: newComment.ticket_id, comment };
        } catch (err: any) {
            return rejectWithValue({
                message: err.response?.data?.message || err.message || 'Failed to add comment'
            });
        }
    }
);

const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {
        clearComments: (state) => {
            state.byTicketId = {};
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCommentsByTicket.pending, (state, action) => {
                state.loading[action.meta.arg] = true;
                state.error = null;
            })
            .addCase(fetchCommentsByTicket.fulfilled, (state, action) => {
                state.loading[action.payload.ticketId] = false;
                state.byTicketId[action.payload.ticketId] = action.payload.comments;
            })
            .addCase(fetchCommentsByTicket.rejected, (state, action) => {
                state.loading[action.meta.arg] = false;
                state.error = action.payload?.message || 'Failed to fetch comments';
            })
            .addCase(addCommentToTicket.pending, (state, action) => {
                state.loading[action.meta.arg.ticket_id] = true;
                state.error = null;
            })
            .addCase(addCommentToTicket.fulfilled, (state, action) => {
                state.loading[action.payload.ticketId] = false;
                if (!state.byTicketId[action.payload.ticketId]) {
                    state.byTicketId[action.payload.ticketId] = [];
                }
                state.byTicketId[action.payload.ticketId].push(action.payload.comment);
            })
            .addCase(addCommentToTicket.rejected, (state, action) => {
                state.loading[action.meta.arg.ticket_id] = false;
                state.error = action.payload?.message || 'Failed to add comment';
            });
    },
});

export const { clearComments } = commentsSlice.actions;
export default commentsSlice.reducer;