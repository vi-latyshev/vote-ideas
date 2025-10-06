export interface DatabaseConfig {
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
    logging: boolean;
}

export interface InfrastructureServices {
    database: DatabaseConfig;
}

export interface InfrastructureConfig {
    services: InfrastructureServices;
}

export type InfrastructureOptions = {
    environment: string;
    config: InfrastructureConfig;
};
