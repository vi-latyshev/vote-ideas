import { HttpError } from '../HttpError';

import type { ApiError } from '../types';

const BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api';

export async function apiGet<T>(path: string): Promise<T> {
    try {
        const res = await fetch(`${BASE_URL}${path}`);
        if (!res.ok) {
            const errorData: ApiError = await res.json();
            throw HttpError.fromApiError(errorData, res.status);
        }

        return await res.json();
    } catch (error) {
        if (error instanceof HttpError) {
            throw error;
        }

        throw new HttpError('UncaughtError', 'Неизвестная ошибка', 0);
    }
}

export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
    try {
        const options: RequestInit = { method: 'POST' };
        if (body) {
            options.headers = { 'Content-Type': 'application/json' };
            options.body = JSON.stringify(body);
        }

        const res = await fetch(`${BASE_URL}${path}`, options);
        if (!res.ok) {
            const errorData: ApiError = await res.json();
            throw HttpError.fromApiError(errorData, res.status);
        }

        return await res.json();
    } catch (error) {
        if (error instanceof HttpError) {
            throw error;
        }

        throw new HttpError('UncaughtError', 'Неизвестная ошибка', 0);
    }
}
