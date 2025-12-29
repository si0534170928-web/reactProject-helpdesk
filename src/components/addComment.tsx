import { Box, Container, TextField, Stack, Typography, Paper, Fade } from "@mui/material"
import { Controller, useForm } from "react-hook-form"
import type { CommentCreate } from "../types/types"
import MyButton from "./MyButton"
import { addCommentToTicket } from "../store/commentsSlice"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "../store/store"
import { useState } from "react"

const AddComment = ({ ticketId }: { ticketId: number }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { control, handleSubmit, reset } = useForm<CommentCreate>();
    const [addComment,setAddcomment]=useState<boolean>(false);

  const onSubmit = async (data: CommentCreate) => {
    try {
   const result = await dispatch(addCommentToTicket({ 
    ticket_id: ticketId, 
    content: data.content 
})).unwrap();
        
        reset(); 
        setAddcomment(false);
    } catch (error) {
      
        console.error("Failed to add comment:", error);
    }
};

    return(
        <Container sx={{ py: 2 }}>
            {addComment && (
                <Fade in={addComment} timeout={300}>
                    <Paper 
                        elevation={3}
                        sx={{ 
                            p: 3, 
                            borderRadius: 3,
                            border: '2px solid #0062FF',
                            background: 'linear-gradient(145deg, #FFFFFF 0%, #F4F7FA 100%)',
                            boxShadow: '0px 8px 32px rgba(0, 98, 255, 0.15)'
                        }}
                    >
                        <Stack spacing={3}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{ 
                                    width: 40, 
                                    height: 40, 
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #0062FF 0%, #4B0082 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Typography sx={{ color: 'white', fontSize: '1.2rem' }}>✏️</Typography>
                                </Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#1A2A35' }}>
                                    Add Your Message
                                </Typography>
                            </Box>

                            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                                <Controller
                                    name="content"
                                    control={control}
                                    rules={{ required: 'Message is required', minLength: { value: 1, message: 'Please enter a message' }}}
                                    render={({ field, fieldState }) => (
                                        <TextField
                                            {...field}
                                            placeholder="Type your message here..."
                                            multiline
                                            rows={4}
                                            fullWidth
                                            variant="outlined"
                                            error={!!fieldState.error}
                                            helperText={fieldState.error?.message}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: 2,
                                                    backgroundColor: 'white',
                                                    border: '2px solid #E8EDF4',
                                                    transition: 'all 0.2s ease',
                                                    '&:hover': {
                                                        borderColor: '#0062FF',
                                                        boxShadow: '0px 4px 12px rgba(0, 98, 255, 0.1)'
                                                    },
                                                    '&.Mui-focused': {
                                                        borderColor: '#0062FF',
                                                        boxShadow: '0px 4px 16px rgba(0, 98, 255, 0.2)'
                                                    }
                                                },
                                                '& .MuiInputBase-input': {
                                                    fontSize: '0.875rem',
                                                    lineHeight: 1.6,
                                                    color: '#1A2A35'
                                                }
                                            }}
                                        />
                                    )}
                                />
                                
                                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                                    <MyButton 
                                        type="submit" 
                                        variant="contained"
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
                                        📤 Send Message
                                    </MyButton>
                                    
                                    <MyButton 
                                        variant="outlined" 
                                        onClick={() => setAddcomment(false)}
                                        sx={{
                                            borderColor: '#D1DCE8',
                                            color: '#5A6B7D',
                                            fontWeight: 600,
                                            px: 4,
                                            py: 1.5,
                                            borderRadius: 2,
                                            '&:hover': {
                                                borderColor: '#A8B8CC',
                                                backgroundColor: 'rgba(90, 107, 125, 0.04)'
                                            }
                                        }}
                                    >
                                        Cancel
                                    </MyButton>
                                </Stack>
                            </Box>
                        </Stack>
                    </Paper>
                </Fade>
            )}
            
            {!addComment && (
                <Fade in={!addComment} timeout={200}>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <MyButton 
                            variant="contained" 
                            onClick={() => setAddcomment(true)}
                            sx={{
                                background: 'linear-gradient(135deg, #FF4500 0%, #FF7733 100%)',
                                color: 'white',
                                fontWeight: 600,
                                px: 4,
                                py: 1.5,
                                borderRadius: 2,
                                textTransform: 'none',
                                fontSize: '0.875rem',
                                boxShadow: '0px 6px 20px rgba(255, 69, 0, 0.3)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #CC3700 0%, #FF4500 100%)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0px 8px 25px rgba(255, 69, 0, 0.4)',
                                }
                            }}
                        >
                            ➕ Add New Message
                        </MyButton>
                    </Box>
                </Fade>
            )}
        </Container>
    )
}
export default AddComment