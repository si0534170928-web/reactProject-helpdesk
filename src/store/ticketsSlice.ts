import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Ticket, TicketCreate, TicketUpdate } from "../types/types";
import { getAllTickets, getTicketsById, updateTicketPriority, ticketDelete, addTicket, updateTicketStatus, changeAgent } from "../services/tiketService";

interface ticketState {
    tickets: Ticket[];
    loading: boolean;
    error: string | null;
}

const initialState: ticketState = {
    tickets: [],
    loading: false,
    error: null
}
const wait = (ms:number) => new Promise(resolve => setTimeout(resolve, ms));
export const fetchAllTickets = createAsyncThunk(
    'tickets/fetchAllTickets',
    async () => {
        await wait(2500); // 2.5 seconds to showcase skeleton animation
        return await getAllTickets();
    }
)

export const fetchTicketById = createAsyncThunk<Ticket, number>(
    'tickets/fetchTicketById',
    async (id: number) => {
        await wait(1800); // 1.8 seconds for ticket details skeleton
        return await getTicketsById(id);
    },
    {
        condition: (id, { getState }) => {
            const { tickets } = getState() as { tickets: ticketState };
            const existingTicket = tickets.tickets.find(t => t.id === id);
            if (existingTicket) {
                return false;
            }
        }
    }
)

export const updatePriority = createAsyncThunk<Ticket, { updateTicket: TicketUpdate; ticket_id: number }>(
    'tickets/updateTicketPriority',
    async ({ updateTicket, ticket_id }) => {
        const updated = await updateTicketPriority(updateTicket, ticket_id);
        return updated as Ticket;
    }
)

export const deleteTicket = createAsyncThunk(
    'tickets/deleteTicket',
    async (ticketId: number) => {
        await ticketDelete(ticketId);
        return ticketId;
    }
)

export const AddTicket = createAsyncThunk<Ticket, TicketCreate>(
    'tickets/addTicket',
    async (ticket: TicketCreate) => {
        const response = await addTicket(ticket);
        return response as Ticket;
    }
)

export const updateStatus = createAsyncThunk<Ticket, { updateTicket: TicketUpdate; ticket_id: number }>(
    'tickets/updateTicketStatus',
    async ({ updateTicket, ticket_id }) => {
        const response = await updateTicketStatus(updateTicket, ticket_id);
        return response as Ticket;
    }
)

export const updateAgent = createAsyncThunk<Ticket, { updateTicket: TicketUpdate; ticket_id: number }>(
    'tickets/updateAgent',
    async ({ updateTicket, ticket_id }) => {
        const response = await changeAgent(updateTicket, ticket_id);
        return response as Ticket;
    }
)

const ticketSlice = createSlice({
    name: 'tickets',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllTickets.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllTickets.fulfilled, (state, action: PayloadAction<Ticket[]>) => {
                state.loading = false;
                state.tickets = action.payload;
            })
            .addCase(fetchAllTickets.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch tickets';
            })
            .addCase(fetchTicketById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTicketById.fulfilled, (state, action: PayloadAction<Ticket>) => {
                state.loading = false;
                const exists = state.tickets.some(t => t.id === action.payload.id);
                if (!exists) {
                    state.tickets.push(action.payload);
                }
            })
            .addCase(fetchTicketById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch ticket';
            })
            .addCase(updatePriority.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updatePriority.fulfilled, (state, action: PayloadAction<Ticket>) => {
                state.loading = false;
                const idx = state.tickets.findIndex(t => t.id === action.payload.id);
                if (idx !== -1) state.tickets[idx] = action.payload;
            })
            .addCase(updatePriority.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to update priority';
            })
            .addCase(deleteTicket.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteTicket.fulfilled, (state, action) => {
                state.loading = false;
                state.tickets = state.tickets.filter(t => t.id !== action.payload);
            })
            .addCase(deleteTicket.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to delete ticket';
            })
            .addCase(AddTicket.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(AddTicket.fulfilled, (state, action: PayloadAction<Ticket>) => {
                state.loading = false;
                state.tickets.push(action.payload);
            })
            .addCase(AddTicket.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to add ticket';
            })
            .addCase(updateStatus.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateStatus.fulfilled, (state, action: PayloadAction<Ticket>) => {
                state.loading = false;
                const idx = state.tickets.findIndex(t => t.id === action.payload.id);
                if (idx !== -1) state.tickets[idx] = action.payload;
            })
            .addCase(updateStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to update status';
            })
            .addCase(updateAgent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateAgent.fulfilled, (state, action: PayloadAction<Ticket>) => {
                state.loading = false;
                const idx = state.tickets.findIndex(t => t.id === action.payload.id);
                if (idx !== -1) state.tickets[idx] = action.payload;
            })
            .addCase(updateAgent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to update agent';
            });
    }
});

export default ticketSlice.reducer;