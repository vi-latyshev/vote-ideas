export interface IdeaResponseDto {
    id: number;
    title: string;
    description: string | null;
    votesCount: number;
    alreadyVoted: boolean;
}

export interface VoteResponseDto {
    ok: boolean;
}

export interface ErrorResponseDto {
    name: string;
    message: string;
    details?: Record<string, unknown> | undefined;
    statusCode: number;
}
