import { DomainKernel } from '../domain/kernel';

import { ApplicationServer } from './services/application-server';
import { ManagementServer } from './services/management-server';

import type { PresentationOptions } from './config';

export class PresentationServices {
  readonly domain: DomainKernel;
  readonly applicationServer: ApplicationServer;
  readonly managementServer: ManagementServer;

  constructor(options: PresentationOptions) {
      this.domain = new DomainKernel(options);

      this.applicationServer = new ApplicationServer(this, options.config.services.applicationServer);
      this.managementServer = new ManagementServer(this, options.config.services.managementServer);
  }

  async run(): Promise<void> {
      await this.domain.run();

      await this.managementServer.start();
      await this.applicationServer.start();
  }

  async shutdown(): Promise<void> {
      await this.applicationServer.stop();
      await this.managementServer.stop();

      await this.domain.shutdown();
  }
}
