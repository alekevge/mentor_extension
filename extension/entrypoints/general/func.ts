
export async function getAuthData(){
    const { pocketbase_auth } = await browser.storage.local.get('pocketbase_auth');

    if (!pocketbase_auth) {
        return {error: 'Нет авторизации PocketBase — войдите заново'};
    }

    try {
        return JSON.parse(pocketbase_auth as string);
    } catch (cause) {
        return {error: `Повреждённые данные авторизации PocketBase ${cause}` };
    }
}


import { ClientResponseError } from "pocketbase";

export function getErrorMsg(err: unknown){
     if (err instanceof ClientResponseError) {
        if (err.status > 0) {
            return err.response?.message || err.message || `HTTP ${err.status}`;
        }
        if (err.isAbort) return 'Запрос отменён';
        return err.originalError?.message || err.message || 'Сервер недоступен';
    }

    if (err instanceof Error) return err.message;
    if (typeof err === 'string') return err;

    try {
        return JSON.stringify(err);
    } catch {
        console.error("Неизвестная ошибка", err)
        return 'Неизвестная ошибка';
    }

}