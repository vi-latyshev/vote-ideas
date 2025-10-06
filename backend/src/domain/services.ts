import { InfrastructureKernel } from '../infrastructure/kernel';

import { VoteService } from './services/vote-service';

import type { DomainOptions } from './config';

export class DomainServices {
  readonly voteService: VoteService;
  readonly infrastructure: InfrastructureKernel;

  constructor(options: DomainOptions) {
      this.infrastructure = new InfrastructureKernel(options);

      this.voteService = new VoteService(this, options.config.services.voteService);
  }

  async run(): Promise<void> {
      await this.infrastructure.run();
  }

  async shutdown(): Promise<void> {
      await this.infrastructure.shutdown();
  }
}
