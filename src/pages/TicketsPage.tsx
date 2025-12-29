import { useEffect } from 'react';

import { useSelector, useDispatch } from 'react-redux';
import type { AppDispatch } from '../store/store';

import {
    Container, Grid, Box
} from '@mui/material';
import type { Ticket } from '../types/types';
import TicketCard from '../components/TicketCard';
import { TicketListSkeleton } from '../components/TicketCardSkeleton';
import type { RootState } from '../store/store';
import { fetchAllTickets } from '../store/ticketsSlice';
import { useNavigate } from 'react-router-dom';
import MyButton from '../components/MyButton';

const TicketsPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: any) => state.auth.user);
    const navigate = useNavigate();
    const tickets: Ticket[] = useSelector((state: RootState) => state.tickets.tickets);
    const loading = useSelector((state: RootState) => state.tickets.loading);
    
    useEffect(() => {
        dispatch(fetchAllTickets());
    }, [user, dispatch]);

    return (
        <Box sx={{ 
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column'
        }}>
            <Container maxWidth="xl" sx={{ pb: 4, pt: 2 }}>
                {loading ? (
                    <TicketListSkeleton count={6} />
                ) : (
                <Box>
                    <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
                        {tickets.map((ticket: Ticket) => (
                            <Grid 
                                size={{ xs: 12, sm: 6, md: 4 }}
                                key={ticket.id}
                                sx={{ 
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                            >
                                <TicketCard ticket={ticket} />
                            </Grid>
                        ))}
                    </Grid>
                    
                    {user.role === 'customer' && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                            <MyButton 
                                variant="contained" 
                                color="primary" 
                                onClick={() => { navigate("/tickets/new") }} 
                                sx={{ 
                                    background: 'linear-gradient(135deg, #0062FF 0%, #4D8AFF 100%)',
                                    color: 'white',
                                    fontWeight: 600,
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: 2,
                                    textTransform: 'none',
                                    boxShadow: '0px 6px 20px rgba(0, 98, 255, 0.3)',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #0046B3 0%, #0062FF 100%)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0px 8px 25px rgba(0, 98, 255, 0.4)',
                                    }
                                }}
                            >
                                Add New Ticket
                            </MyButton>
                        </Box>
                    )}
                </Box>
            )}
            </Container>
        </Box>
    );
};

export default TicketsPage;