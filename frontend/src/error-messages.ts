import { HttpErrorName } from './HttpError';

export const ERROR_MESSAGES: Record<string, string> = {
    [HttpErrorName.AlreadyVotedError]: 'Вы уже голосовали за эту идею',
    [HttpErrorName.LimitVotesReachedError]: 'Достигнут лимит голосов для вашего IP',
    [HttpErrorName.IdeaNotFoundError]: 'Идея не найдена',
    [HttpErrorName.HttpError]: 'Произошла неизвестная ошибка',
};

export const ERROR_ICONS: Record<string, string> = {
    [HttpErrorName.AlreadyVotedError]: '✅',
    [HttpErrorName.LimitVotesReachedError]: '🚫',
    [HttpErrorName.IdeaNotFoundError]: '🔍',
    [HttpErrorName.HttpError]: '⚠️',
};
