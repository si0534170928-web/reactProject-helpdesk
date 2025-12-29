import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Box
} from '@mui/material';
import type { AppDispatch, RootState } from '../store/store';
import { AddTicket } from '../store/ticketsSlice';
import { fetchPriorities, fetchStatuses } from '../store/MetaDataSlice';
import type { TicketCreate } from '../types/types';
import MyButton from '../components/MyButton';

const NewTicket = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  const { priorities } = useSelector((state: RootState) => state.metadata);
  const { loading } = useSelector((state: RootState) => state.tickets);

  const { control, handleSubmit, reset, formState: { isValid } } = useForm<TicketCreate>({
    defaultValues: {
      subject: '',
      description: '',
      priority_id: undefined,
      status_id: 1
    },
    mode: 'onChange'
  });

  useEffect(() => {
    dispatch(fetchPriorities());
    dispatch(fetchStatuses());
  }, [dispatch]);

  const onSubmit = async (data: TicketCreate) => {
    try {
      await dispatch(AddTicket(data)).unwrap();
      setSuccessMessage('Ticket created successfully!');
      reset();
      setTimeout(() => {
        navigate('/'); // Navigate back to dashboard
      }, 2000);
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  };

  return (
    <Container maxWidth="md" sx={{ pb: 4, pt: 2 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Create New Ticket
        </Typography>
        
        {successMessage && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {successMessage}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
          <Controller
            name="subject"
            control={control}
            rules={{ required: 'Subject is required', minLength: { value: 3, message: 'Subject must be at least 3 characters' } }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Subject"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                margin="normal"
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            rules={{ required: 'Description is required', minLength: { value: 10, message: 'Description must be at least 10 characters' } }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Description"
                multiline
                rows={4}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                margin="normal"
              />
            )}
          />

          <Controller
            name="priority_id"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth margin="normal">
                <InputLabel>Priority</InputLabel>
                <Select {...field} label="Priority">
                  {priorities?.map((priority) => (
                    <MenuItem key={priority.id} value={priority.id}>
                      {priority.name}
                    </MenuItem>
                  )) || []}
                </Select>
              </FormControl>
            )}
          />

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <MyButton
              type="submit"
              variant="contained"
              disabled={!isValid || loading}
              fullWidth
            >
              {loading ? 'Creating...' : 'Create Ticket'}
            </MyButton>
            <MyButton
              variant="outlined"
              onClick={() => navigate('/')}
              fullWidth
            >
              Cancel
            </MyButton>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default NewTicket;