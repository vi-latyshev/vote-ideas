import React, { useMemo } from 'react';

import { ERROR_MESSAGES, ERROR_ICONS } from '../error-messages';

import type { HttpError } from '../HttpError';

interface ErrorNotificationProps {
    error: HttpError | string;
    onRetry?: () => void;
    onDismiss?: () => void;
}

export const ErrorNotification = ({
    error,
    onRetry,
    onDismiss,
}: ErrorNotificationProps) => {
    const errorMessage = useMemo(() => {
        if (typeof error === 'string') {
            return error;
        }

        return ERROR_MESSAGES[error.name] ?? error.message ?? ERROR_MESSAGES.HttpError;
    }, [error]);

    const errorIcon = useMemo(() => {
        if (typeof error === 'string') {
            return ERROR_ICONS.HttpError;
        }

        return ERROR_ICONS[error.name] ?? ERROR_ICONS.HttpError;
    }, [error]);

    return (
        <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-red-200">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-lg">{errorIcon}</span>
                    <span>{errorMessage}</span>
                </div>
                <div className="flex items-center gap-2">
                    {onRetry && (
                        <button
                            onClick={onRetry}
                            className="text-sm text-red-300 hover:text-red-200 underline"
                        >
                            Повторить
                        </button>
                    )}
                    {onDismiss && (
                        <button
                            onClick={onDismiss}
                            className="text-sm text-red-300 hover:text-red-200"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
