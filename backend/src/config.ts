import type { DomainConfig } from './domain/config';
import type { PresentationConfig } from './presentation/config';

export type AppConfig = PresentationConfig & DomainConfig;

export interface AppOptions {
    environment: string;
    config: AppConfig;
}
