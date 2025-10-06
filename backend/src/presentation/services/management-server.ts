import { ManageController } from '../controllers/manage-controller';
import { HttpError } from '../errors/http-error';

import type { ErrorResponseDto } from '../dto';
import type { ManagementServerConfig } from '../config';
import type { PresentationServices } from '../services';
import type {
    IHttpServer,
} from '../../infrastructure/types/http';

export class ManagementServer {
    private readonly _services: PresentationServices;
    private readonly _controller: ManageController;
    private readonly _config: ManagementServerConfig;
    private readonly _httpServer: IHttpServer;

    constructor(services: PresentationServices, config: ManagementServerConfig) {
        this._services = services;
        this._config = config;
        this._controller = new ManageController(services);

        this._httpServer = this._services.domain.services.infrastructure.services.httpServerFactory.create(
            this._config.http.type,
            this._config.http
        );

        this.registerRoutes();
    }

    async start(): Promise<void> {
        await this._httpServer.run();
    }

    async stop(): Promise<void> {
        await this._httpServer.shutdown();
    }

    private registerRoutes(): void {
        this._httpServer.registerRoute(
            [
                {
                    method: 'GET',
                    path: '/health',
                    handler: this._controller.health,
                },
            ],
            { prefix: this._config.prefix }
        );

        this._httpServer.createErrorHandler((error) => {
            if (error instanceof HttpError) {
                const errorResponse: ErrorResponseDto = {
                    name: error.name || 'InternalError',
                    message: error.message,
                    details: error.details,
                    statusCode: error.statusCode,
                };

                return {
                    statusCode: error.statusCode,
                    body: errorResponse,
                };
            }
            const errorResponse: ErrorResponseDto = {
                name: 'InternalError',
                statusCode: 500,
                message: 'Internal server error',
            };
            console.error('Unhandled error:', error);

            return {
                statusCode: 500,
                body: errorResponse,
            };
        });
    }
}
