import { FastifyHttpServer } from '../entities/fastify-http-server';
import { HttpServerType } from '../types/http';

import type { InfrastructureServices } from '../services';
import type { HttpConfig, IHttpServer } from '../types/http';

export class HttpServerFactory {
    private readonly _services: InfrastructureServices;

    constructor(services: InfrastructureServices) {
        this._services = services;
    }

    create(type: HttpServerType, config: HttpConfig): IHttpServer {
        switch (type) {
            case HttpServerType.FASTIFY:
                return new FastifyHttpServer(this._services, config);
            default:
                throw new Error(`Unsupported HTTP server type: ${type}`);
        }
    }
}
