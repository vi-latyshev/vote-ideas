import { getQueryBuilder } from '../utils/typeorm';

import type { DatabaseRepositories } from './database-service';
import type { VoteRepository as DomainVoteRepository } from '../../domain/ports/vote-repository';
import type { ParamsWithTransaction } from '../types/typeorm';

export class VoteRepositoryImpl implements DomainVoteRepository {
    constructor(
        private readonly _voteRepository: DatabaseRepositories['vote'],
    ) {}

    async hasIpVotedForIdea(params: ParamsWithTransaction<{ ideaId: number; ipAddress: string }>): Promise<boolean> {
        const { queryBuilder } = getQueryBuilder(params, this._voteRepository);

        if (params.transactionManager) {
            queryBuilder.setLock('pessimistic_write');
        }

        const exists = await queryBuilder
            .where('idea_id = :ideaId', { ideaId: params.data.ideaId })
            .andWhere('ip_address = :ipAddress', { ipAddress: params.data.ipAddress })
            .getExists();

        return exists;
    }

    async getDistinctIdeasVotedCount(params: ParamsWithTransaction<{ ipAddress: string }>): Promise<number> {
        const { queryBuilder } = getQueryBuilder(params, this._voteRepository, 'vote');

        const result = await queryBuilder
            .select('COUNT(DISTINCT vote.idea_id)', 'count')
            .where('vote.ip_address = :ip', { ip: params.data.ipAddress })
            .getRawOne();

        return parseInt(result.count);
    }

    async addVote(params: ParamsWithTransaction<{ ideaId: number; ipAddress: string }>): Promise<void> {
        const { queryBuilder } = getQueryBuilder(params, this._voteRepository);

        await queryBuilder
            .insert()
            .values({
                ideaId: params.data.ideaId,
                ipAddress: params.data.ipAddress,
            })
            .execute();
    }
}
