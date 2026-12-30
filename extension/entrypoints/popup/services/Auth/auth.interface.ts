import { RecordModel } from "pocketbase";

export interface User extends RecordModel{
    name: string;
    surname: string;
    isMentor: boolean;
    mentor: Mentor;
    group: string;
} 

type Mentor = string|null;

export interface Auth{
    username: string;
    password: string;
}

export interface NewUser{
    name: string;
    surname: string;
    username: string;
    password: string;
}

export interface StudentGroup{
    id: string;
    name: string;
}

export interface StudentGroupRequest{
    name: string;
}