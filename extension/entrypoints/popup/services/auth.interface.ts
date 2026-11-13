export interface User{
    name: string;
    surname: string;
    isMentor: boolean;
    mentor: Mentor
} 

type Mentor = string|null;

export interface Auth{
    login: string;
    password: string;
}

export interface NewUser{
    name: string;
    surname: string;
    username: string;
    password: string;
}