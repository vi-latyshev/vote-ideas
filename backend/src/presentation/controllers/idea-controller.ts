import { bind } from 'bind-decorator';

import { HttpError } from '../errors/http-error';

import type { HttpRequest, HttpResponse } from '../../infrastructure/types/http';
import type { IdeaResponseDto, VoteResponseDto } from '../dto';
import type { PresentationServices } from '../services';

export class IdeaController {
    private readonly _services: PresentationServices;

    constructor(_services: PresentationServices) {
        this._services = _services;
    }

    @bind
    async getAllIdeas(req: HttpRequest): Promise<HttpResponse<IdeaResponseDto[]>> {
        const { voteService } = this._services.domain.services;
        const ideas = await voteService.getAllIdeas();
        // @todo мб стоит добавить батчинг
        const votedStatuses = await Promise.all(
            ideas.map((idea) => voteService.hasIpVotedForIdea(idea.id, req.ip)),
        );

        const response: IdeaResponseDto[] = ideas.map((idea, idx) => ({
            id: idea.id,
            title: idea.title,
            description: idea.description,
            votesCount: idea.votesCount,
            alreadyVoted: votedStatuses[idx],
        }));

        return {
            statusCode: 200,
            body: response,
        };
    }

    @bind
    async voteForIdea(req: HttpRequest): Promise<HttpResponse<VoteResponseDto>> {
        const ideaId = Number((req.params as { id: string }).id);

        if (!Number.isFinite(ideaId) || ideaId <= 0) {
            throw new HttpError('Invalid idea id', {}, 400);
        }

        await this._services.domain.services.voteService.addVote(ideaId, req.ip);
        const response: VoteResponseDto = { ok: true };

        return {
            statusCode: 201,
            body: response,
        };
    }
}
