import { PresentationServices } from './services';

import type { PresentationOptions } from './config';

export class PresentationKernel {
  readonly services: PresentationServices;

  constructor(options: PresentationOptions) {
      this.services = new PresentationServices(options);
  }

  async run(): Promise<void> {
      await this.services.run();
  }

  async shutdown(): Promise<void> {
      await this.services.shutdown();
  }
}
