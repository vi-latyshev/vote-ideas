import type { ParamsWithTransaction, QueryBuilderResult } from '../types/typeorm';
import type * as typeorm from 'typeorm';

export const getQueryBuilder = <
    Props extends unknown = null,
    Entity extends typeorm.ObjectLiteral = typeorm.ObjectLiteral,
    RequireTransaction extends boolean = false
>(
        params: ParamsWithTransaction<Props, RequireTransaction>,
        repository: typeorm.Repository<Entity>,
        alias?: string
    ): QueryBuilderResult<Entity> => {
    const { transactionManager } = params;

    const repositoryEntity = transactionManager
        ? transactionManager.getRepository(repository.target)
        : repository;

    const queryBuilder = repositoryEntity.createQueryBuilder(alias);

    return {
        repository: repositoryEntity,
        queryBuilder,
    };
};
