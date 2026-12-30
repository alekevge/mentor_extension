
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

export function getErrorMsg_(err: unknown){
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

/**
 * Возвращает текст ошибки для показа пользователю.
 * Принимает как выброшенную ошибку PocketBase SDK, так и тело ответа сервера.
 */
export function getErrorMsg__II(err: any): string {
    const source = err?.response ?? err;
    const messages: string[] = [];

    const collect = (value: any, depth = 0): void => {
        if (!value || typeof value !== 'object' || depth > 5) return;

        if (typeof value.error === 'string') messages.push(value.error);
        Object.values(value).forEach((child) => collect(child, depth + 1));
        if (typeof value.message === 'string') messages.push(value.message);
    };

    collect(source);

    const text = messages
        .map((message) => message.trim())
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)[0];

    if (text) return text;
    if (err instanceof Error) return err.message;
    if (typeof err === 'string') return err;
    return 'Неизвестная ошибка';
}



export function getErrorMsg(err: unknown): string {
    if (err instanceof ClientResponseError && err.status <= 0 && err.isAbort) {
        return 'Запрос отменён';
    }

    const e: any = err;
    const body: any = e?.response ?? (err instanceof ClientResponseError ? null : e);

    const fieldMessages: string[] = [];
    if (body?.data && typeof body.data === 'object') {
        for (const field of Object.values(body.data)) {
            const message = (field as any)?.message;
            if (typeof message === 'string' && message.trim()) {
                fieldMessages.push(message.trim());
            }
        }
    }

    const serverMessage =
        fieldMessages.sort((a, b) => b.length - a.length)[0] ||
        body?.error?.message ||
        (typeof body?.error === 'string' ? body.error : undefined) ||
        body?.message;

    if (typeof serverMessage === 'string' && serverMessage.trim()) {
        return serverMessage.trim();
    }

    if (err instanceof ClientResponseError) {
        return (
            err.originalError?.message ||
            err.message ||
            (err.status > 0 ? `HTTP ${err.status}` : 'Сервер недоступен')
        );
    }

    return (
        e?.originalError?.message ||
        e?.message ||
        (typeof err === 'string' ? err : 'Неизвестная ошибка')
    );
}