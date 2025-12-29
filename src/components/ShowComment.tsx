
import { Box, Paper, Typography } from "@mui/material";
import type { Comment } from "../types/types";
interface commentDetails{
    comment:Comment,
    isMe:boolean
}
const ShowComment=({ comment, isMe }:commentDetails)=>{
        
    return(
        <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isMe ? 'flex-end' : 'flex-start',
        mb: 2,
        px: 2,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 1.5,
          position: 'relative',
          maxWidth: '70%',
          backgroundColor: isMe ? '#1976d2' : '#f5f5f5',
          color: isMe ? 'white' : 'black',
          borderRadius: isMe ? '15px 15px 0 15px' : '15px 15px 15px 0',
          
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            width: 0,
            height: 0,
            borderTop: '10px solid transparent',
            ...(isMe ? {
              right: -8,
              borderLeft: '10px solid #1976d2', 
            } : {
              left: -8,
              borderRight: '10px solid #f5f5f5', 
            })
          }
        }}
      >
        <Typography variant="caption" sx={{ fontWeight: 'bold', display: 'block', mb: 0.5 }}>
          {comment.author_name}
        </Typography>
        <Typography variant="body1">
          {comment.content}
        </Typography>
      </Paper>
    </Box>
    )
}
export default ShowComment;