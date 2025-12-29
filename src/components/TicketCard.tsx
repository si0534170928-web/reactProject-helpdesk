import { Box, Card, CardContent, Chip, Stack, Typography, IconButton } from "@mui/material";
import { Star as StarIcon, StarBorder as StarBorderIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import type { Ticket } from "../types/types";
import { useNavigate } from "react-router-dom";
import { deleteTicket } from "../store/ticketsSlice";
import type { AppDispatch } from "../store/store";

const statusColors: { [key: string]: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' } = {
    'Open': 'success',
    'Pending': 'warning',
    'Closed': 'error',
};
interface TicketCardProps {
    ticket: Ticket;
}

const TicketCard = ({ ticket }: TicketCardProps) => {
 const navigate = useNavigate();
 const dispatch = useDispatch<AppDispatch>();

  const renderPriorityStars = (priority: number) => {
        return (
            <Box sx={{ display: 'flex', color: '#ffc107' }}>
                {[1, 2, 3].map((star) => (
                    star <= priority 
                        ? <StarIcon key={star} fontSize="small" /> 
                        : <StarBorderIcon key={star} fontSize="small" />
                ))}
            </Box>
        );
    };
     const handleCardClick = () => {
        navigate(`/tickets/${ticket.id}`);
    };

    const handleDeleteClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click when delete button is clicked
        
        if (window.confirm('Are you sure you want to delete this ticket?')) {
            dispatch(deleteTicket(ticket.id));
        }
    };

    return (
      <Card 
            sx={{ 
                width: '100%',
                minWidth: '280px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                borderRadius: 3,
                border: '1px solid #E8EDF4',
                background: 'linear-gradient(145deg, #FFFFFF 0%, #F9FAFB 100%)',
                boxShadow: '0px 2px 8px rgba(0, 98, 255, 0.08)',
                boxSizing: 'border-box',
                '&:hover': { 
                    boxShadow: '0px 8px 32px rgba(0, 98, 255, 0.2)', 
                    transform: 'translateY(-4px)',
                    borderColor: '#0062FF'
                }
            }}
        onClick={() => {handleCardClick()}}
        >
          <CardContent sx={{ 
              flexGrow: 1, 
              display: 'flex', 
              flexDirection: 'column',
              p: 3
          }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box sx={{ maxWidth: '70%' }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                {ticket.subject}
                            </Typography>
                            {/* הצגת הכוכבים ליד הכותרת */}
                            {renderPriorityStars(ticket.priority_id)}
                        </Stack>
                        
                        <Typography variant="body2" color="text.secondary" noWrap>
                            {ticket.description}
                        </Typography>
                    </Box>
                    
                    <Stack alignItems="flex-end" spacing={1}>
                        {/* Delete Button in top right */}
                        <IconButton 
                            onClick={handleDeleteClick}
                            size="small"
                            sx={{
                                color: 'text.secondary',
                                transition: 'color 0.2s ease',
                                '&:hover': {
                                    color: 'error.main'
                                }
                            }}
                            aria-label="Delete ticket"
                        >
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                        
                        <Chip 
                            label={ticket.status_name}
                            color={(statusColors[ticket.status_name] || 'default') as 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'} 
                            size="small" 
                            sx={{ fontWeight: 'bold' }}
                        />
                        <Typography variant="caption" color="text.secondary">
                            {new Date(ticket.created_at).toLocaleDateString()}
                        </Typography>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
 }  
 export default TicketCard;