import { InfrastructureServices } from './services';

import type { InfrastructureOptions } from './config';

export class InfrastructureKernel {
    readonly services: InfrastructureServices;

    constructor(options: InfrastructureOptions) {
        this.services = new InfrastructureServices(options);
    }

    async run(): Promise<void> {
        await this.services.run();
    }

    async shutdown(): Promise<void> {
        await this.services.shutdown();
    }
}
