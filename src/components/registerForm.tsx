
import { Controller, useForm } from "react-hook-form";
import type { userRegistureData } from "../types/types";
import { 
  TextField, 
  Box, 
  CircularProgress, 
  Typography, 
  Paper,
  Stack,
  Divider
} from "@mui/material";
import type { RegisterProps } from "../pages/Register";
import { useNavigate } from "react-router-dom";
import MyButton from "./MyButton";

function RegisterForm({ onRegisterSubmit, serverError }: RegisterProps) {
  const navigate = useNavigate();
  
  const { control, handleSubmit, formState: { isValid, isSubmitting } } = useForm<userRegistureData>({
    defaultValues: { name: "", email: "", password: "" }, 
    mode: "onChange"
  });

  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '70vh',
      px: 2
    }}>
      <Paper 
        elevation={8}
        sx={{ 
          p: 4, 
          maxWidth: 420,
          width: '100%',
          borderRadius: '16px',
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 12px 48px rgba(0, 98, 255, 0.15)',
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              color: '#1A2A35',
              mb: 1
            }}
          >
            יצירת חשבון
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{ fontSize: '1rem' }}
          >
            הצטרפו למערכת התמיכה המקצועית שלנו
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit(onRegisterSubmit)}>
          <Stack spacing={3}>
            <Controller 
              name="name" 
              control={control} 
              rules={{ 
                required: "שם מלא נדרש",
                minLength: {
                  value: 2,
                  message: "שם חייב להכיל לפחות 2 תווים"
                }
              }} 
              render={({ field, fieldState }) => (
                <TextField 
                  {...field} 
                  label="שם מלא"
                  error={!!fieldState.error} 
                  helperText={fieldState.error?.message}
                  fullWidth
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '12px',
                      backgroundColor: '#F8FAFC',
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0062FF',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0062FF',
                        borderWidth: '2px',
                      },
                    },
                  }}
                />
              )} 
            />

            <Controller 
              name="email" 
              control={control} 
              rules={{ 
                required: "כתובת אימייל נדרשת",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "כתובת אימייל לא תקינה"
                }
              }} 
              render={({ field, fieldState }) => (
                <TextField 
                  {...field} 
                  label="כתובת אימייל"
                  type="email"
                  error={!!fieldState.error} 
                  helperText={fieldState.error?.message}
                  fullWidth
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '12px',
                      backgroundColor: '#F8FAFC',
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0062FF',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0062FF',
                        borderWidth: '2px',
                      },
                    },
                  }}
                />
              )} 
            />

            <Controller 
              name="password" 
              control={control} 
              rules={{ 
                required: "סיסמה נדרשת", 
                minLength: {
                  value: 6,
                  message: "סיסמה חייבת להכיל לפחות 6 תווים"
                },
                maxLength: {
                  value: 20,
                  message: "סיסמה לא יכולה להכיל יותר מ-20 תווים"
                }
              }} 
              render={({ field, fieldState }) => (
                <TextField 
                  {...field}
                  type="password" 
                  label="סיסמה"
                  error={!!fieldState.error} 
                  helperText={fieldState.error?.message}
                  fullWidth
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '12px',
                      backgroundColor: '#F8FAFC',
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0062FF',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0062FF',
                        borderWidth: '2px',
                      },
                    },
                  }}
                />
              )} 
            />

            {serverError && (
              <Typography 
                color="error" 
                variant="body2"
                sx={{ 
                  textAlign: 'center', 
                  fontWeight: 500,
                  p: 2,
                  backgroundColor: '#FFF5F5',
                  borderRadius: '8px',
                  border: '1px solid #FED7D7'
                }}
              >
                {serverError}
              </Typography>
            )}

            <MyButton 
              type="submit" 
              disabled={!isValid || isSubmitting}
              fullWidth
              variant="contained"
              sx={{ 
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #FF4500 0%, #FF7733 100%)',
                boxShadow: '0px 8px 24px rgba(255, 69, 0, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #CC3700 0%, #FF4500 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0px 12px 32px rgba(255, 69, 0, 0.4)',
                },
                '&:disabled': {
                  background: '#E0E0E0',
                  transform: 'none',
                  boxShadow: 'none',
                }
              }}
            >
              {isSubmitting ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <CircularProgress size={20} color="inherit" />
                  <span>נרשם...</span>
                </Stack>
              ) : "הרשמה"}
            </MyButton>

            <Divider sx={{ my: 2 }}>
              <Typography variant="body2" color="text.secondary">
                כבר יש לך חשבון?
              </Typography>
            </Divider>

            <MyButton 
              variant="outlined"
              fullWidth
              onClick={() => navigate('/login')}
              sx={{ 
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: '12px',
                borderColor: '#0062FF',
                color: '#0062FF',
                '&:hover': {
                  borderColor: '#0046B3',
                  backgroundColor: 'rgba(0, 98, 255, 0.05)',
                }
              }}
            >
              התחברות
            </MyButton>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default RegisterForm;
