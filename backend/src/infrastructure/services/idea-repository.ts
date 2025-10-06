import { IdeaMapper } from '../mappers/idea-mapper';
import { getQueryBuilder } from '../utils/typeorm';

import type { DatabaseRepositories } from './database-service';
import type { IdeaRepository as DomainIdeaRepository, Idea } from '../../domain/ports/idea-repository';
import type { ParamsWithTransaction } from '../types/typeorm';

export class IdeaRepositoryImpl implements DomainIdeaRepository {
    constructor(
        private readonly _repository: DatabaseRepositories['idea']
    ) {}

    async findAll(params: ParamsWithTransaction): Promise<Idea[]> {
        const { queryBuilder } = getQueryBuilder(params, this._repository);

        const ormIdeas = await queryBuilder
            .orderBy('votes_count', 'DESC')
            .addOrderBy('id', 'ASC')
            .getMany();

        return ormIdeas.map(IdeaMapper.toDomain);
    }

    async findById(params: ParamsWithTransaction<{ id: number }>): Promise<Idea | null> {
        const { queryBuilder } = getQueryBuilder(params, this._repository);

        if (params.transactionManager) {
            queryBuilder.setLock('pessimistic_write');
        }

        const ormIdea = await queryBuilder
            .where('id = :id', { id: params.data.id })
            .getOne();

        return ormIdea ? IdeaMapper.toDomain(ormIdea) : null;
    }

    async upsetVote(params: ParamsWithTransaction<{ id: number }>): Promise<void> {
        const { queryBuilder } = getQueryBuilder(params, this._repository);

        await queryBuilder
            .update()
            .set({ votesCount: () => 'votesCount + 1' })
            .where('id = :id', { id: params.data.id })
            .execute();
    }
}
