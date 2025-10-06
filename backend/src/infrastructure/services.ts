import { DatabaseService } from './services/database-service';
import { IdeaRepositoryImpl } from './services/idea-repository';
import { VoteRepositoryImpl } from './services/vote-repository';
import { HttpServerFactory } from './services/http-server-factory';

import type { IdeaRepository } from '../domain/ports/idea-repository';
import type { VoteRepository as DomainVoteRepository } from '../domain/ports/vote-repository';
import type { InfrastructureOptions } from './config';

export class InfrastructureServices {
  readonly httpServerFactory: HttpServerFactory;
  readonly databaseService: DatabaseService;
  readonly ideaRepository: IdeaRepository;
  readonly voteRepository: DomainVoteRepository;

  constructor(options: InfrastructureOptions) {
      this.httpServerFactory = new HttpServerFactory(this);

      this.databaseService = new DatabaseService(options.config.services.database);
      this.ideaRepository = new IdeaRepositoryImpl(
          this.databaseService.repositories.idea
      );
      this.voteRepository = new VoteRepositoryImpl(
          this.databaseService.repositories.vote,
      );
  }

  async run(): Promise<void> {
      await this.databaseService.run();
  }

  async shutdown(): Promise<void> {
      await this.databaseService.shutdown();
  }
}
