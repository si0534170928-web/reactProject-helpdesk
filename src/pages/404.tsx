import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import MyButton from "../components/MyButton";

const NotFound = () => {
  const navigate = useNavigate();
  
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh', 
      width: '100%',
      textAlign: 'center',
      backgroundColor: '#F5F7FA',
      margin: 0,
      padding: 0
    }}>
      <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold' }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 3 }}>
        אופס! הדף שחיפשת לא קיים. 🔍
      </Typography>
      <MyButton variant="contained" onClick={() => navigate('/')}>
        חזרה לדף הבית
      </MyButton>
    </Box>
  );
};

export default NotFound;