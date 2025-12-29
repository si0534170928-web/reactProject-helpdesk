import { useEffect, useState } from "react";
import { Container, Paper, Typography, Divider, Chip, Box, IconButton, Stack } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../store/store";
import { updateStatus, updatePriority, updateAgent, fetchTicketById } from '../store/ticketsSlice';
import UpdateField from "../components/updateField";
import type { TicketUpdate } from "../types/types";
import MyButton from "../components/MyButton";
import Comments from "../components/Comments";
import  AddComment  from '../components/addComment';
import TicketDetailsSkeleton from "../components/TicketDetailsSkeleton";


function TicketDetails() {
    const { id } = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    
    const user = useSelector((state: RootState) => state.auth.user);
    const ticket = useSelector((state: RootState) => 
        state.tickets.tickets.find(t => t.id === Number(id))
    );
    const loading = useSelector((state: RootState) => state.tickets.loading);
     
    const { control, handleSubmit, reset, setValue } = useForm<TicketUpdate>();
    const [activeUpdateField, setActiveUpdateField] = useState<'status' | 'priority' | 'agent' | null>(null);

    
    useEffect(() => {
        if (id) {
            dispatch(fetchTicketById(Number(id)));
        }
    }, [dispatch, id]);
    
    const handleUpdateClick = (field: 'status' | 'priority' | 'agent') => {
        setActiveUpdateField(field);
        
        // Set default values based on current ticket data
        if (field === 'status' && ticket) {
            setValue('status_id', ticket.status_id);
        } else if (field === 'priority' && ticket) {
            setValue('priority_id', ticket.priority_id);
        } else if (field === 'agent' && ticket) {
            setValue('assigned_to', ticket.assigned_to || undefined);
        }
    };

    const onUpdateSubmit = async (data: TicketUpdate) => {
        if (!ticket) return;
        try {
            if (activeUpdateField === 'status') {
                await dispatch(updateStatus({ ticket_id: ticket.id, updateTicket: { status_id: data.status_id } })).unwrap();
            } else if (activeUpdateField === 'priority') {
                await dispatch(updatePriority({ ticket_id: ticket.id, updateTicket: { priority_id: data.priority_id } })).unwrap();
            } else if (activeUpdateField === 'agent') {
                await dispatch(updateAgent({ ticket_id: ticket.id, updateTicket: { assigned_to: data.assigned_to } })).unwrap();
            }
            setActiveUpdateField(null);
            reset();
        } catch (err) {
            console.error(err);
        }
    };

    const handleBack = () => {
        navigate('/');
    };

    const handleCreateTicket = () => {
        navigate('/tickets/new');
    };

    if (loading && !ticket) {
        return <TicketDetailsSkeleton />;
    }

    if (!ticket) {
        return null;
    }
    
    return (
        <Container maxWidth="md" sx={{ pb: 4, pt: 2 }}>
            <Paper sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <IconButton onClick={handleBack} sx={{ mr: 2 }}>
                        <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', flex: 1 }}>
                        {ticket.subject}
                    </Typography>
                </Box>
                
                <Stack spacing={3}>
                    <Typography variant="body1">
                        {ticket.description}
                    </Typography>
                    
                    {activeUpdateField !== null ? (
                        <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 2 }}>
                            <UpdateField
                                field={activeUpdateField} 
                                control={control} 
                                onSubmit={onUpdateSubmit}
                                currentValue={
                                    activeUpdateField === 'status' ? ticket.status_id :
                                    activeUpdateField === 'priority' ? ticket.priority_id :
                                    ticket.assigned_to
                                }
                            />
                            <MyButton size="small" onClick={() => setActiveUpdateField(null)} sx={{ mt: 1 }}>
                                Cancel
                            </MyButton>
                            <MyButton 
                                size="small" 
                                onClick={handleSubmit(onUpdateSubmit)}
                                variant="contained" 
                                sx={{ mt: 1, ml: 1 }}
                            >
                                Save Changes
                            </MyButton>
                        </Box>
                    ) : (
                        <Box>
                            <Divider sx={{ mb: 2 }} />
                            <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                                <Chip label={`Status: ${ticket.status_name}`} color="primary" variant="outlined" />
                                <Chip label={`Priority: ${ticket.priority_name}`} color="secondary" variant="outlined" />
                                {ticket.assigned_to ? (
                                    <Chip label={`Agent: ${ticket.assigned_to}`} color="default" variant="outlined" />
                                ) : null}
                            </Stack>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                Created At: {new Date(ticket.created_at).toLocaleString()}
                            </Typography>
                        </Box>
                    )}
                </Stack>

                <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    {activeUpdateField === null ? (
                        <>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                {user?.role === 'customer' ? (
                                    <MyButton onClick={handleCreateTicket} variant="contained" color="primary">
                                        ADD TICKET
                                    </MyButton>
                                ) : null}

                                {(user?.role === 'admin' || user?.role === 'agent') ? (
                                    <>
                                        <MyButton onClick={() => handleUpdateClick('status')} variant="outlined">
                                            Update Status
                                        </MyButton>
                                        <MyButton onClick={() => handleUpdateClick('priority')} variant="outlined">
                                            Update Priority
                                        </MyButton>
                                    </>
                                ) : null}
                                
                                {user?.role === 'admin' ? (
                                    <MyButton onClick={() => handleUpdateClick('agent')} variant="outlined">
                                        Update Agent
                                    </MyButton>
                                ) : null}
                            </Box>
                            
                            <MyButton onClick={handleBack} color="inherit" variant="outlined">
                                Close
                            </MyButton>
                            <Comments id={ticket.id} />
                            <AddComment ticketId={ticket.id} />
                        </>
                    ) : null}
                </Box>
            </Paper>

        </Container>
    );
}

export default TicketDetails;


