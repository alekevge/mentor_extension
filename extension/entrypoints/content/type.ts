export interface Variant{
    authRequired: boolean,
    createdAt: string,
    description: string,
    group: string,
    hideAnswer:boolean,
    id: string,
    ids: string[],
    kim: number,
    oneAttempt: boolean,
    realMode: boolean,
    type: string,
    updatedAt: string,
    user_id: string
}

export interface Task{
    description: string;
    kim: number;
    comment: string;
}