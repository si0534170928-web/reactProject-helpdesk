
import { Controller, useForm } from "react-hook-form";
import type { userLoginData } from "../types/types";
import { 
  TextField, 
  Box, 
  CircularProgress, 
  Typography, 
  Paper,
  Stack,
  Divider
} from "@mui/material";
import type { LoginProps } from "../pages/Login"; 
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthError } from "../store/AuthSlice";
import type { RootState } from "../store/store";
import MyButton from "./MyButton";

function LoginForm( {onLoginSubmit,serverError }: LoginProps) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authLoading = useSelector((state: RootState) => state.auth.loading);
  const { control, handleSubmit, watch, formState: { isValid, isSubmitting } } = useForm<userLoginData>({
    defaultValues: { email: "", password: "" },
    mode: "onChange"
  });

  const watchedFields = watch();
  useEffect(() => {
    if (serverError) {
      dispatch(clearAuthError());
    }
  }, [watchedFields, dispatch, serverError]);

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
            ברוכים הבאים
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{ fontSize: '1rem' }}
          >
            התחברו למערכת התמיכה המקצועית
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit(onLoginSubmit)}>
          <Stack spacing={3}>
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
              disabled={!isValid || authLoading || isSubmitting}
              fullWidth
              variant="contained"
              sx={{ 
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0062FF 0%, #4D8AFF 100%)',
                boxShadow: '0px 8px 24px rgba(0, 98, 255, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0046B3 0%, #0062FF 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0px 12px 32px rgba(0, 98, 255, 0.4)',
                },
                '&:disabled': {
                  background: '#E0E0E0',
                  transform: 'none',
                  boxShadow: 'none',
                }
              }}
            >
              {(authLoading || isSubmitting) ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <CircularProgress size={20} color="inherit" />
                  <span>מתחבר...</span>
                </Stack>
              ) : "התחברות"}
            </MyButton>

            <Divider sx={{ my: 2 }}>
              <Typography variant="body2" color="text.secondary">
                או
              </Typography>
            </Divider>

            <MyButton 
              variant="outlined"
              fullWidth
              onClick={() => navigate('/register')}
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
              יצירת חשבון חדש
            </MyButton>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default LoginForm;