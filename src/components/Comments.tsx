import { Container, Typography, Dialog, DialogContent, DialogActions, Box, Stack, Skeleton, Chip, Fade } from "@mui/material"
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import type { Comment as myComment } from "../types/types";
import MyButton from "./MyButton";
import { useState, useEffect } from "react";
import ShowComment from "./ShowComment";
import { fetchCommentsByTicket } from "../store/commentsSlice";
import OnCommentsListLoading from "./OnCommentListLoading.tsx";
const Comments=({id}:{id:number})=>{
    const dispatch=useDispatch<AppDispatch>();
    const comments=useSelector((state:RootState)=>state.comments.byTicketId[id] || []);
    const loading=useSelector((state:RootState)=>state.comments.loading[id] || false);
    const userId=useSelector((state:RootState)=>state.auth.user?.id);
    const [show,setShow]=useState<boolean>(false);

    useEffect(() => {
        if (id && !comments.length) {
            dispatch(fetchCommentsByTicket(id));
        }
    }, [id, comments.length, dispatch]);
    
    const isMe=(comment:myComment)=>{
        return comment.author_id===userId;
    }
    return(
        <Container>
            <MyButton 
                type="button" 
                variant="contained" 
                onClick={()=>setShow(true)}
                sx={{
                    background: 'linear-gradient(135deg, #FF4500 0%, #FF7733 100%)',
                    color: 'white',
                    fontWeight: 600,
                    px: 3,
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: 'none',
                    boxShadow: '0px 4px 12px rgba(255, 69, 0, 0.25)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #CC3700 0%, #FF4500 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0px 8px 24px rgba(255, 69, 0, 0.35)',
                    }
                }}
            >
                View Comments
            </MyButton>
            
            <Dialog 
                open={show} 
                onClose={()=>setShow(false)} 
                maxWidth="md" 
                fullWidth
                PaperProps={{
                    sx: { 
                        borderRadius: 3,
                        overflow: 'hidden',
                        boxShadow: '0px 24px 48px rgba(26, 42, 53, 0.24)',
                    }
                }}
            >
                <Box sx={{ 
                    background: 'linear-gradient(135deg, #0062FF 0%, #4B0082 100%)',
                    p: 3,
                    color: 'white'
                }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
                            Support Conversation
                        </Typography>
                        <Chip 
                            label="Live" 
                            size="small"
                            sx={{ 
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                color: 'white',
                                fontWeight: 600,
                                '&::before': {
                                    content: '""',
                                    display: 'inline-block',
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    backgroundColor: '#00FF88',
                                    marginRight: 1,
                                    animation: 'pulse 2s infinite'
                                },
                                '@keyframes pulse': {
                                    '0%': { opacity: 1 },
                                    '50%': { opacity: 0.5 },
                                    '100%': { opacity: 1 }
                                }
                            }}
                        />
                    </Stack>
                </Box>
                
                <DialogContent sx={{ 
                    p: 0, 
                    backgroundColor: '#F4F7FA',
                    minHeight: 400,
                    maxHeight: 500,
                    overflow: 'auto'
                }}>
                    {loading ? (
                        <Box sx={{ p: 3 }}>
                            <OnCommentsListLoading count={4} />
                        </Box>
                    ) : comments.length > 0 ? (
                        <Stack spacing={2} sx={{ p: 3 }}>
                            {comments.map((c:myComment, index)=>(
                                <Fade in={true} timeout={300 + index * 100} key={c.id}>
                                    <div>
                                        <ShowComment comment={c} isMe={isMe(c)}/>
                                    </div>
                                </Fade>
                            ))}
                        </Stack>
                    ) : (
                        <Box sx={{ 
                            display: 'flex', 
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: 300,
                            color: 'text.secondary'
                        }}>
                            <Typography variant="body1" sx={{ mb: 1, color: '#7A8BA0' }}>
                                💭 No messages yet
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#A8B8CC' }}>
                                Start the conversation below
                            </Typography>
                        </Box>
                    )}
                </DialogContent>
                
                <DialogActions sx={{ 
                    p: 3, 
                    backgroundColor: 'white',
                    borderTop: '1px solid #E8EDF4'
                }}>
                    <MyButton 
                        onClick={()=>setShow(false)}
                        variant="outlined"
                        sx={{
                            borderColor: '#D1DCE8',
                            color: '#5A6B7D',
                            fontWeight: 600,
                            px: 3,
                            '&:hover': {
                                borderColor: '#0062FF',
                                backgroundColor: 'rgba(0, 98, 255, 0.04)'
                            }
                        }}
                    >
                        Close
                    </MyButton>
                </DialogActions>
            </Dialog>
        </Container>
    )
}

export default Comments;