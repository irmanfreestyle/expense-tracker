export type AppErrorCode = 'VALIDATION' | 'NOT_FOUND' | 'DATABASE' | 'UNKNOWN';

export class AppError extends Error {
  readonly code: AppErrorCode;

  constructor(code: AppErrorCode, message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = 'AppError';
    this.code = code;
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super('VALIDATION', message);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends AppError {
  constructor(entity: string) {
    super('NOT_FOUND', `${entity} not found`);
    this.name = 'NotFoundError';
  }
}

export class DatabaseError extends AppError {
  constructor(message: string, cause?: unknown) {
    super('DATABASE', message, { cause });
    this.name = 'DatabaseError';
  }
}

const FALLBACK_MESSAGE = 'Something went wrong. Please try again.';

/** User-facing message for any thrown value. Only AppError messages are shown verbatim. */
export const getErrorMessage = (error: unknown): string =>
  error instanceof AppError ? error.message : FALLBACK_MESSAGE;
