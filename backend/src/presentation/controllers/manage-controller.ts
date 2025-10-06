import { bind } from 'bind-decorator';

import type { PresentationServices } from '../services';
import type { HttpRequest, HttpResponse } from '../../infrastructure/types/http';

interface HealthResponseDto {
    status: 'ok' | 'error';
    environment: string;
    timestamp: string;
    uptime: number;
    version?: string;
}

export class ManageController {
    private readonly _services: PresentationServices;

    constructor(_services: PresentationServices) {
        this._services = _services;
    }

    @bind
    async health(_req: HttpRequest): Promise<HttpResponse<HealthResponseDto>> {
        try {
            const healthResponse: HealthResponseDto = {
                status: 'ok',
                environment: this._services.domain.environment,
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                version: process.env.npm_package_version || '1.0.0',
            };

            return {
                statusCode: 200,
                body: healthResponse,
            };
        } catch (error) {
            const errorResponse: HealthResponseDto = {
                status: 'error',
                environment: this._services.domain.environment,
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                version: process.env.npm_package_version || '1.0.0',
            };

            return {
                statusCode: 503,
                body: errorResponse,
            };
        }
    }
}
