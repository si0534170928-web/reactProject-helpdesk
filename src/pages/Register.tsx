
import { useDispatch, useSelector } from 'react-redux';
import type { ComponentType } from 'react';
import type { AppDispatch, RootState } from '../store/store';
import { loginUser, registerUser } from '../store/AuthSlice';
import type { userRegistureData } from '../types/types';
import MainLayout from '../components/Layout/mainLayout';
import RegisterForm from '../components/registerForm';
import { useNavigate } from 'react-router';
export interface RegisterProps {
  onRegisterSubmit: (data: userRegistureData) => Promise<void>;
  serverError?: string | null;
}
function Register() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const authError = useSelector((state: RootState) => state.auth.error);
  const onRegisterSubmit = async (data: userRegistureData) => {
    try {
      await dispatch(registerUser(data)).unwrap();
      console.log("succeded");
      dispatch(loginUser({ email: data.email, password: data.password }));
      navigate("/");

    } catch (err) {
      const error = err as { message: string };
      console.error("registration error", error.message);
    }
  };

  const TypedRegisterForm = RegisterForm as ComponentType<{
    onRegisterSubmit: (data: userRegistureData) => Promise<void>;
    serverError?: string | null;
  }>;

  return (
    <MainLayout>
      <TypedRegisterForm onRegisterSubmit={onRegisterSubmit} serverError={authError} />
    </MainLayout>
  );
}

export default Register
