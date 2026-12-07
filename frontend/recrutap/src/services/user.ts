import api from './api'

export interface CurrentUser {
    id: string;
    name: string;
    email: string;
    role: "admin" | "recruiter"
}

export const getUser =async() => {
    const response = await api.get('/me');
    return response.data;
}