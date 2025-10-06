import type { ParamsWithTransaction } from '../../infrastructure/types/typeorm';

export interface Idea {
    readonly id: number;
    readonly title: string;
    readonly description: string | null;
    readonly votesCount: number;
}

export interface IdeaRepository {
    findAll(params: ParamsWithTransaction): Promise<Idea[]>;
    findById(params: ParamsWithTransaction<{ id: number }>): Promise<Idea | null>;
    upsetVote(params: ParamsWithTransaction<{ id: number }>): Promise<void>;
}
