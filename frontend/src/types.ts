export interface Idea {
    id: number;
    title: string;
    description: string | null;
    votesCount: number;
    alreadyVoted: boolean;
}

export interface ApiError {
    name: string;
    message: string;
    details?: Record<string, unknown>;
}
