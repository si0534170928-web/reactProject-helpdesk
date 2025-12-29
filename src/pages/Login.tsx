
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import { loginUser } from '../store/AuthSlice';
import type { userLoginData } from '../types/types';
import MainLayout from '../components/Layout/mainLayout';
import LoginForm from '../components/LoginForm';
import { Navigate, useNavigate } from 'react-router-dom';
export interface LoginProps {
  onLoginSubmit: (data: userLoginData) => Promise<void>;
  serverError?: string | null;
}

function Login() {
  const user = useSelector((state: RootState) => state.auth.user);
  const isInitialized = useSelector((state: RootState) => state.auth.isInitialized)
  const authError = useSelector((state: RootState) => state.auth.error);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  if (isInitialized && user) {
    return <Navigate to="/" replace />;
  }

  const onLoginSubmit = async (data: userLoginData) => {
    try {
      const result = await dispatch(loginUser(data)).unwrap();
      console.log('Login successful:', result.user);
      navigate("/");
    } catch (err) {
      const error = err as { message: string };
      console.error("login error", error.message);
    }
  };

  return (
    <MainLayout>
      <LoginForm onLoginSubmit={onLoginSubmit} serverError={authError} />
    </MainLayout>
  );
}

export default Login
