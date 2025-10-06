import type { InfrastructureConfig, InfrastructureOptions } from '../infrastructure/config';

export interface VoteServiceConfig {
    maxDistinctIdeasPerIp: number;
}

export interface DomainServices {
    voteService: VoteServiceConfig;
}

export type DomainConfig = InfrastructureConfig & {
    services: DomainServices;
};

export type DomainOptions = InfrastructureOptions & {
    config: DomainConfig;
};
