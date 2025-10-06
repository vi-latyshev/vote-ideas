// eslint-disable-next-line max-classes-per-file
export class DomainError extends Error {
    readonly details?: Record<string, unknown>;

    constructor(message: string, details?: Record<string, unknown>) {
        super(message);
        this.name = 'DomainError';

        this.details = details;
    }

    toJSON(): {
        name: string;
        message: string;
        details: Record<string, unknown> | undefined;
    } {
        return {
            name: this.name,
            message: this.message,
            details: this.details,
        };
    }
}

export class IdeaNotFoundError extends DomainError {
    constructor(message: string, details?: Record<string, unknown>) {
        super(message, details);
        this.name = 'IdeaNotFoundError';
    }
}

export class AlreadyVotedError extends DomainError {
    constructor(message: string, details?: Record<string, unknown>) {
        super(message, details);
        this.name = 'AlreadyVotedError';
    }
}

export class LimitVotesReachedError extends DomainError {
    constructor(message: string, details?: Record<string, unknown>) {
        super(message, details);
        this.name = 'LimitVotesReachedError';
    }
}
