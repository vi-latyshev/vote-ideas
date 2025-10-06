import {
    AlreadyVotedError, IdeaNotFoundError, LimitVotesReachedError,
} from '../errors';

import type { VoteServiceConfig } from '../config';
import type { DomainServices } from '../services';
import type { Idea } from '../ports/idea-repository';

export class VoteService {
    private readonly _services: DomainServices;
    private readonly _config: VoteServiceConfig;

    constructor(services: DomainServices, config: VoteServiceConfig) {
        this._services = services;
        this._config = config;
    }

    async getAllIdeas(): Promise<Idea[]> {
        return this._services.infrastructure.services.ideaRepository.findAll({});
    }

    async hasIpVotedForIdea(ideaId: number, ipAddress: string): Promise<boolean> {
        return this._services.infrastructure.services.voteRepository.hasIpVotedForIdea({
            data: { ideaId, ipAddress },
        });
    }

    async addVote(ideaId: number, ipAddress: string): Promise<void> {
        const {
            ideaRepository, voteRepository, databaseService,
        } = this._services.infrastructure.services;

        await databaseService.executeInTransaction(async (transactionManager) => {
            const idea = await ideaRepository.findById({
                transactionManager,
                data: { id: ideaId },
            });

            if (!idea) {
                throw new IdeaNotFoundError('Idea not found', { ideaId });
            }

            const hasIpVotedForIdea = await voteRepository
                .hasIpVotedForIdea({
                    transactionManager,
                    data: { ideaId, ipAddress },
                });

            if (hasIpVotedForIdea) {
                throw new AlreadyVotedError('Already voted', { ideaId });
            }

            const distinctCount = await voteRepository
                .getDistinctIdeasVotedCount({
                    transactionManager,
                    data: { ipAddress },
                });

            if (distinctCount >= this._config.maxDistinctIdeasPerIp) {
                throw new LimitVotesReachedError('Limit votes reached', {
                    ideaId,
                    maxVotes: this._config.maxDistinctIdeasPerIp,
                });
            }

            await ideaRepository.upsetVote({
                transactionManager,
                data: { id: ideaId },
            });
            await voteRepository.addVote({
                transactionManager,
                data: { ideaId, ipAddress },
            });
        });
    }
}
