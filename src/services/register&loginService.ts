import http from './http';
export const postUserRegister = async (name: string, email: string, password: string) => {
   const response = await http.post('/auth/register', { name, email, password });
   return response.data;
}
export const postUserLogin = async (email: string, password: string) => {
   const response = await http.post('/auth/login', { email, password });
   return response.data;
}

export const getCurrentUser = async () => {
   const response = await http.get('/auth/me');
   return response.data;
} 