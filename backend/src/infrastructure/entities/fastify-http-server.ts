import fastify from 'fastify';
import cors from '@fastify/cors';
import proxyIp from 'fastify-ip';

import type { InfrastructureServices } from '../services';
import type {
    FastifyReply,
    FastifyRequest,
    FastifyInstance,
    RouteOptions as FastifyRouteOptions,
} from 'fastify';
import type {
    IHttpServer,
    RouteOptions,
    HttpConfig,
    REQUEST_METHODS,
    ErrorHandler,
    RouteRegistrationOptions,
} from '../types/http';

export class FastifyHttpServer implements IHttpServer {
    // @ts-expect-error
    private _services: InfrastructureServices;
    private _app: FastifyInstance;
    private _config: HttpConfig;

    constructor(services: InfrastructureServices, config: HttpConfig) {
        this._services = services;
        this._config = config;

        this._app = fastify({
            // logger: false,
        });

        this.init();
    }

    async run(): Promise<void> {
        try {
            await this._app.listen({
                port: this._config.port,
                host: this._config.host,
            });
            console.log(`Server started on port ${this._config.port}`);
        } catch (err) {
            console.error('Failed to start server:', err);
            throw err;
        }
    }

    async shutdown(): Promise<void> {
        await this._app.close();
    }

    registerRoute(routes: RouteOptions[], options?: RouteRegistrationOptions): void {
        this._app.register((fastifyInstance) => {
            routes.forEach((route) => {
                fastifyInstance.route({
                    method: route.method,
                    url: route.path,
                    handler: FastifyHttpServer.createRouteHandler(route.handler),
                });
            });
        }, { prefix: options?.prefix });
    }

    createErrorHandler(errorHandler: ErrorHandler): void {
        this._app.setErrorHandler((error: Error, request: FastifyRequest, reply: FastifyReply) => {
            const response = errorHandler(error, {
                ip: request.ip,
                route: request.url,
                params: request.params,
                headers: request.headers,
                query: request.query,
                method: request.method.toUpperCase() as (typeof REQUEST_METHODS)[number],
                transportRequest: request.raw,
            });

            reply.status(response.statusCode).send(response.body);
        });
    }

    private init(): void {
        this._app.register(cors, {
            origin: this._config.corsOrigin,
            credentials: this._config.credentials,
        });
        this._app.register(proxyIp);
    }

    private static createRouteHandler(
        handler: RouteOptions['handler']
    ): FastifyRouteOptions['handler'] {
        return async (request: FastifyRequest, reply: FastifyReply) => {
            const response = await handler({
                ip: request.ip,
                route: request.url,
                params: request.params,
                headers: request.headers,
                query: request.query,
                method: request.method.toUpperCase() as (typeof REQUEST_METHODS)[number],
                transportRequest: request.raw,
            });

            reply.status(response.statusCode).send(response.body);
        };
    }
}
