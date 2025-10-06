import { apiGet, apiPost } from './client';

import type { Idea } from '../types';

export function getIdeas(): Promise<Idea[]> {
    return apiGet<Idea[]>('/ideas');
}

export function voteForIdea(id: number): Promise<{ ok: true }> {
    return apiPost<{ ok: true }>(`/ideas/${id}/vote`);
}
