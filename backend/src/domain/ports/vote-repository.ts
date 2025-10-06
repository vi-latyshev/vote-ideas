import type { ParamsWithTransaction } from '../../infrastructure/types/typeorm';

export interface Vote {
    readonly id: number;
    readonly ideaId: number;
    readonly ipAddress: string;
}

export interface VoteRepository {
    hasIpVotedForIdea(params: ParamsWithTransaction<{ ideaId: number; ipAddress: string }>): Promise<boolean>;
    getDistinctIdeasVotedCount(params: ParamsWithTransaction<{ ipAddress: string }>): Promise<number>;
    addVote(params: ParamsWithTransaction<{ ideaId: number; ipAddress: string }>): Promise<void>;
}
