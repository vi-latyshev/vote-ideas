export enum HttpErrorName {
    AlreadyVotedError = 'AlreadyVotedError',
    LimitVotesReachedError = 'LimitVotesReachedError',
    IdeaNotFoundError = 'IdeaNotFoundError',
    HttpError = 'HttpError',
}

export class HttpError extends Error {
    readonly name: string;
    readonly status: number;
    readonly details?: Record<string, unknown>;

    constructor(name: string, message: string, status: number, details?: Record<string, unknown>) {
        super(message);
        this.name = HttpErrorName.HttpError;
        this.name = name;
        this.status = status;
        this.details = details;
    }

    static fromApiError(
        apiError: { name: string; message: string; details?: Record<string, unknown> },
        status: number,
    ): HttpError {
        return new HttpError(apiError.name, apiError.message, status, apiError.details);
    }

    static isAlreadyVotedError(error: unknown): boolean {
        return error instanceof HttpError && error.name === HttpErrorName.AlreadyVotedError;
    }

    static isLimitReachedError(error: unknown): boolean {
        return error instanceof HttpError && error.name === HttpErrorName.LimitVotesReachedError;
    }

    static isIdeaNotFoundError(error: unknown): boolean {
        return error instanceof HttpError && error.name === HttpErrorName.IdeaNotFoundError;
    }

    static isServerError(error: unknown): boolean {
        return error instanceof HttpError && error.status >= 500;
    }

    static isClientError(error: unknown): boolean {
        return error instanceof HttpError && error.status >= 400 && error.status < 500;
    }
}
