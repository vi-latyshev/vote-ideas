import type { IncomingHttpHeaders, IncomingMessage } from 'http';

export const REQUEST_METHODS = [
    'GET',
    'POST',
    'PATCH',
    'PUT',
    'DELETE',
    'OPTIONS',
] as const;

interface IBaseRequest {
    params?: unknown;
    headers?: IncomingHttpHeaders;
    query?: unknown;
    locals?: unknown;
}

export type HttpRequest<T extends IBaseRequest = IBaseRequest> = {
    ip: string;
    route: string;
    params: T['params'];
    headers: T['headers'];
    query: T['query'];
    method: (typeof REQUEST_METHODS)[number];
    transportRequest: IncomingMessage;
};

export type HttpResponse<R = unknown> = {
    statusCode: number;
    body: R;
};

export interface RouteRegistrationOptions {
    prefix?: string;
}

export type RouteOptions = {
    method: (typeof REQUEST_METHODS)[number];
    path: string;
    handler: <T extends IBaseRequest = IBaseRequest, R = unknown>(
        request: HttpRequest | HttpRequest<T>,
    ) => Promise<HttpResponse | HttpResponse<R>>;
};

export type IHttpServer = {
    run(): Promise<void>;
    shutdown(): Promise<void>;
    registerRoute(routes: RouteOptions[], options?: RouteRegistrationOptions): void;
    createErrorHandler(errorHandler: ErrorHandler): void;
};

export type ErrorHandler = (error: Error, request: HttpRequest) => HttpResponse;

export enum HttpServerType {
    FASTIFY = 'fastify',
}

export interface HttpConfig {
    type: HttpServerType;
    port: number;
    host: string;
    corsOrigin?: string[];
    credentials?: boolean;
}
