import { AppKernels } from '../app';
import { Idea } from '../infrastructure/entities/typeorm/idea';

import type { Idea as DomainIdea } from '../domain/ports/idea-repository';

const ideas = Array.from({ length: 20 }).map<DomainIdea>((_, i) => ({
    id: i + 1,
    title: `Идея #${i + 1}`,
    description: `Очень интересное описание идеи #${i + 1}`,
    votesCount: 0,
}));

const seed = async (): Promise<void> => {
    const appKernels = new AppKernels();

    await appKernels.services.presentation.services.domain.run();

    const repo = appKernels.services.presentation.services.domain.services.infrastructure
        .services.databaseService.repositories.idea;

    const count = await repo.count();

    if (count === 0) {
        const ideasOrm = ideas.map((ideaDto) => {
            const idea = new Idea();

            idea.title = ideaDto.title;
            idea.description = ideaDto.description;
            idea.votesCount = ideaDto.votesCount;

            return idea;
        });
        await repo.save(ideasOrm);

        console.log('Seeded ideas: ', ideas.length);
    } else {
        console.log('Ideas already exist, skipping seed');
    }

    await appKernels.services.presentation.services.domain.shutdown();
};

seed().catch((e) => {
    console.error(e);
    process.exit(1);
});
