import type { DomainConfig, DomainOptions } from '../domain/config';
import type { HttpConfig } from '../infrastructure/types/http';

export type ApplicationServerConfig = {
    prefix: string;
    http: HttpConfig;
};

export type ManagementServerConfig = {
    prefix: string;
    http: HttpConfig;
};

export type PresentationServicesConfig = {
    applicationServer: ApplicationServerConfig;
    managementServer: ManagementServerConfig;
};

export type PresentationConfig = DomainConfig & {
    services: PresentationServicesConfig;
};

export type PresentationOptions = DomainOptions & {
    config: PresentationConfig;
};
