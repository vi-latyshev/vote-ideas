import React from 'react';

import type { Idea } from '../types';

interface IdeaItemProps {
    idea: Idea;
    disabled: boolean;
    onVote: (id: number) => void;
}

export const IdeaItem = ({
    idea, disabled, onVote,
}: IdeaItemProps) => {
    const isVoted = idea.alreadyVoted;
    const buttonText = isVoted ? 'Вы голосовали' : 'Проголосовать';
    const buttonClassName = isVoted
        ? 'inline-flex items-center rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white cursor-default'
        : 'inline-flex items-center rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50';

    return (
        <div className="mb-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 backdrop-blur">
            <div className="flex items-center justify-between">
                <div>
                    <div className="font-semibold">{idea.title}</div>
                    {idea.description && <div className="mt-1 text-zinc-400">{idea.description}</div>}
                </div>
                <div className="inline-flex items-center gap-2">
                    <span className="tabular-nums text-zinc-300">{idea.votesCount}</span>
                    <button
                        onClick={() => onVote(idea.id)}
                        disabled={disabled}
                        className={buttonClassName}
                    >
                        {buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
};
