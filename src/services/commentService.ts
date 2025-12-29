import http from "./http";

const getTicketComments = async (ticketId: number) => {
    const response=await http.get(`/tickets/${ticketId}/comments`);
    return response.data;
}

const addCommentToTicket = async (ticketId: number, content: string) => {
    const response=await http.post(`/tickets/${ticketId}/comments`, { content });
    return response.data;
}   
export { getTicketComments, addCommentToTicket };