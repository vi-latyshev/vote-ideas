import { DomainError } from '../../domain/errors';

export class HttpError extends DomainError {
  readonly statusCode: number;

  constructor(
    message: string,
    details?: Record<string, unknown>,
    statusCode: number = 500,
  ) {
      super(message, details);
      this.name = 'HttpError';
      this.statusCode = statusCode;
  }

  override toJSON(): {
      name: string;
      message: string;
      details: Record<string, unknown> | undefined;
      statusCode: number;
  } {
      const {
          name, message, details,
      } = super.toJSON();

      return {
          name,
          message,
          details,
          statusCode: this.statusCode,
      };
  }
}
