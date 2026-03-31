export type ConvoModel = {
    id: number,
    userId: number,
    userName: string,
    userAvatar: string,
    message: string,
    action: string,
    date: string,
    files: {
        fileType: string;
        fileValue: string;
        fileName: string;
    }[];
}

export interface HistoryState {
    id: string;
}

export interface Params {
    id: string;  
}

export type TicketModel = {
    title: string
}

export interface FileData {
    file: {
        name?: string;
        type?: string;
    };
    url: string;
}

interface FileDetails {
    path: string; 
}

export interface ReplyData {
    id: number;
    url: string;
    file: FileDetails;
}

interface User {
    id: number;
    firstName: string;
    lastName: string;
    image: string;
    email: string;
}

export type TicketDetailsModel = {
    id: number;
    title: string;
    category: string;
    priority: string;
    status: string;
    date: number;
    lastResponse: number;
    user: User;
}
