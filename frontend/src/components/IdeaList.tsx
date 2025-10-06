import React from 'react';

import { IdeaItem } from './IdeaItem';

import type { Idea } from '../types';

interface IdeaListProps {
    ideas: Idea[];
    onVote: (id: number) => void;
}

export const IdeaList = ({
    ideas, onVote,
}: IdeaListProps) => (
    <div>
        {ideas.map((idea) => (
            <IdeaItem
                key={idea.id}
                idea={idea}
                disabled={idea.alreadyVoted}
                onVote={onVote}
            />
        ))}
    </div>
);
