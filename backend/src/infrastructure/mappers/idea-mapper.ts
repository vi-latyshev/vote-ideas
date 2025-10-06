import type { Idea as OrmIdea } from '../entities/typeorm/idea';
import type { Idea } from '../../domain/ports/idea-repository';

interface IMapper<
    Domain,
    Database = unknown,
    Request = unknown,
    Response = unknown
> {
    dbToDomain?(database: Database): Domain;
    domainToDb?(domain: Domain): Database;
    requestToDomain?(request: Request): Domain;
    domainToResponse?(domain: Domain): Response;
}

export class IdeaMapper implements IMapper<Idea, OrmIdea, HttpRequest, HttpResponse> {

}

// export class IdeaMapper {
//     static toDomain(ormIdea: OrmIdea): Idea {
//         return {
//             id: ormIdea.id,
//             title: ormIdea.title,
//             description: ormIdea.description,
//             votesCount: ormIdea.votesCount,
//         };
//     }

//     static toOrm(domainIdea: Idea): Partial<OrmIdea> {
//         return {
//             id: domainIdea.id,
//             title: domainIdea.title,
//             description: domainIdea.description,
//             votesCount: domainIdea.votesCount,
//         };
//     }
// }
