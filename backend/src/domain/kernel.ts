import { DomainServices } from './services';

import type { DomainOptions } from './config';

export class DomainKernel {
    readonly environment: string;
    readonly services: DomainServices;

    constructor(options: DomainOptions) {
        this.environment = options.environment;
        this.services = new DomainServices(options);
    }

    async run(): Promise<void> {
        await this.services.run();
    }

    async shutdown(): Promise<void> {
        await this.services.shutdown();
    }
}
