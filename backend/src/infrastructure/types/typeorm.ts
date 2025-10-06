import type {
    EntityManager, ObjectLiteral, Repository, SelectQueryBuilder,
} from 'typeorm';

export type ParamsWithTransaction<
    Props extends unknown = null,
    RequireTransaction extends boolean = false
> = (
    Props extends null
        ? {} : {
            data: Props;
        }
) & (
    RequireTransaction extends true ? {
        transactionManager: EntityManager;
    } : {
        transactionManager?: EntityManager;
    });

export type QueryBuilderResult<Entity extends ObjectLiteral> = {
    queryBuilder: SelectQueryBuilder<Entity>;
    repository: Repository<Entity>;
};
