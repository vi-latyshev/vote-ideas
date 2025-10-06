import React, { useEffect, useState } from 'react';

import { getIdeas, voteForIdea } from './api/ideas';
import { IdeaList } from './components/IdeaList';
import { ErrorNotification } from './components/ErrorNotification';
import { HttpError } from './HttpError';

import type { Idea } from './types';

export const App = () => {
    const [ideas, setIdeas] = useState<Idea[]>([]);
    const [limitReached, setLimitReached] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<HttpError | string | null>(null);

    useEffect(() => {
        getIdeas()
            .then(setIdeas)
            .catch((err: HttpError) => {
                setError(err);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleVote = async (id: number) => {
        try {
            await voteForIdea(id);

            setIdeas((prev) => (
                prev.map((i) => (
                    i.id === id ? {
                        ...i,
                        votesCount: i.votesCount + 1,
                        alreadyVoted: true,
                    } : i
                ))
            ));
        } catch (err: unknown) {
            if (HttpError.isAlreadyVotedError(err)) {
                setIdeas((prev) => (
                    prev.map((i) => (
                        i.id === id ? { ...i, alreadyVoted: true } : i
                    ))
                ));

                return;
            }
            if (HttpError.isLimitReachedError(err)) {
                setLimitReached(true);
                setError(null);

                return;
            }

            setError(err as HttpError);
        }
    };

    const handleRetry = () => {
        setError(null);
        setLoading(true);
        getIdeas()
            .then(setIdeas)
            .catch((err: HttpError) => setError(err))
            .finally(() => setLoading(false));
    };

    const handleDismissError = () => {
        setError(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
                <div className="text-zinc-300">Загрузка…</div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
                <div className="max-w-md mx-auto p-6">
                    <ErrorNotification
                        error={error}
                        onRetry={handleRetry}
                        onDismiss={handleDismissError}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <div className="mx-auto max-w-3xl p-6">
                <h1 className="text-2xl font-semibold tracking-tight mb-4">Идеи развития продукта</h1>
                {limitReached && (
                    <div className="mb-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-yellow-200">
                        Достигнут лимит 10 голосов для вашего IP.
                    </div>
                )}
                {error && (
                    <ErrorNotification
                        error={error}
                        onRetry={handleRetry}
                        onDismiss={handleDismissError}
                    />
                )}
                <IdeaList ideas={ideas} onVote={handleVote} />
            </div>
        </div>
    );
};
