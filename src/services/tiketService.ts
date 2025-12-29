import http from './http';
import type { Ticket, TicketCreate, TicketUpdate } from '../types/types';
import type { AxiosError } from 'axios';
const wait = (ms:number) => new Promise(resolve => setTimeout(resolve, ms));

export const getAllTickets = async (): Promise<Ticket[]> => {
   wait(5000);
   const response = await http.get('/tickets');
   return response.data;
}

export const getTicketsById = async (id: number): Promise<Ticket[]> => {
   const response = await http.get(`/tickets/${id}`);
   return response.data;
}

export const updateTicketPriority = async (updateTicket: TicketUpdate, ticket_id: number): Promise<any> => {
   try {
      const response = await http.patch(`/tickets/${ticket_id}`, {
         priority_id: updateTicket.priority_id,
         status_id: updateTicket.status_id,
         assigned_to: updateTicket.assigned_to
      });
      return response;
   } catch (err) {
      throw err as AxiosError;
   }
}

export const updateTicketStatus = async (updateTicket: TicketUpdate, ticket_id: number): Promise<Ticket> => {
   try {
      const { data } = await http.patch<Ticket>(`/tickets/${ticket_id}`, {
         status_id: updateTicket.status_id
      });
      return data;
   } catch (err) {
      throw err as AxiosError;
   }
}

export const addTicket = async (ticketAdd: TicketCreate): Promise<TicketCreate> => {
   try {
      const response = await http.post('/tickets', {
         subject: ticketAdd.subject,
         description: ticketAdd.description,
         priority_id: ticketAdd.priority_id,
         status_id: ticketAdd.status_id,
         assigned_to: ticketAdd.assigned_to
      });
      return response.data;
   } catch (err) {
      throw err as AxiosError;
   }
}

export const ticketDelete = async (ticketId: number): Promise<any> => {
   try {
      const response = await http.delete(`/tickets/${ticketId}`);
      return response;
   } catch (err) {
      throw err as AxiosError;
   }
}
export const changeAgent=async(updateTicket: TicketUpdate, ticket_id: number):Promise<any>=>{
   try {
      const response = await http.patch(`/tickets/${ticket_id}`, {
         assigned_to: updateTicket.assigned_to
      });
      return response;
   } catch (err) {      
      throw err as AxiosError;
   }
}