export interface ErrorResponse {
  message: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'agent' | 'admin';
  created_at: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  description?: string;
}

export interface CreateUserAdmin {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'agent' | 'admin';
}

export interface Status {
  id: number;
  name: string;
}

export interface Priority {
  id: number;
  name: string;
}

export interface Ticket {
  id: number;
  subject: string;
  description: string;
  status_id: number;
  priority_id: number;
  status_name: string;
  priority_name: string;
  created_by: number;
  assigned_to: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface TicketCreate {
  subject: string;
  description: string;
  status_id?: number;
  priority_id?: number;
  assigned_to?: number | null;
}

export interface TicketUpdate {
  status_id?: number;
  priority_id?: number;
  assigned_to?: number | null;
}

export interface Comment {
  id: number;
  ticket_id: number;
  author_id: number;
  content: string;
  author_name: string;
  author_email: string;
  created_at: string;
}

export interface CommentCreate {
  ticket_id: number;
  content: string;
}
export interface userRegistureData{
  name:string;
  email:string;
  password:string;
}
export interface userLoginData{
  email:string;
  password:string;
}