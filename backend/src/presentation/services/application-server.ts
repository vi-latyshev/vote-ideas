import { IdeaController } from '../controllers/idea-controller';
import { HttpError } from '../errors/http-error';
import {
    AlreadyVotedError, DomainError, IdeaNotFoundError, LimitVotesReachedError,
} from '../../domain/errors';

import type {
    ErrorResponseDto,
} from '../dto';
import type {
    IHttpServer,
} from '../../infrastructure/types/http';
import type { PresentationServices } from '../services';
import type { ApplicationServerConfig } from '../config';

export class ApplicationServer {
    private readonly _services: PresentationServices;
    private readonly _controller: IdeaController;
    private readonly _config: ApplicationServerConfig;
    private readonly _httpServer: IHttpServer;

    constructor(services: PresentationServices, config: ApplicationServerConfig) {
        this._services = services;
        this._config = config;
        this._controller = new IdeaController(services);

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
                    path: '/ideas',
                    handler: this._controller.getAllIdeas,
                },
                {
                    method: 'POST',
                    path: '/ideas/:id/vote',
                    handler: this._controller.voteForIdea,
                },
            ],
            { prefix: this._config.prefix }
        );

        this._httpServer.createErrorHandler((error) => {
            if (error instanceof HttpError) {
                return {
                    statusCode: error.statusCode,
                    body: error.toJSON(),
                };
            }
            if (error instanceof DomainError) {
                if (error instanceof IdeaNotFoundError) {
                    return {
                        statusCode: 404,
                        body: error.toJSON(),
                    };
                }
                if (error instanceof AlreadyVotedError) {
                    return {
                        statusCode: 400,
                        body: error.toJSON(),
                    };
                }
                if (error instanceof LimitVotesReachedError) {
                    return {
                        statusCode: 400,
                        body: error.toJSON(),
                    };
                }

                return {
                    statusCode: 500,
                    body: error.toJSON(),
                };
            }

            const errorResponse: ErrorResponseDto = {
                name: 'InternalError',
                statusCode: 500,
                message: 'Internal server error',
            };
            console.error('Unhandled http error:', error);

            return {
                statusCode: 500,
                body: errorResponse,
            };
        });
    }
}
