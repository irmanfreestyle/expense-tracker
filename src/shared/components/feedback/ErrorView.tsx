import { getErrorMessage } from '@/core/errors/AppError';

import { EmptyState } from './EmptyState';

interface ErrorViewProps {
  error: unknown;
  onRetry?: () => void;
}

export const ErrorView = ({ error, onRetry }: ErrorViewProps) => (
  <EmptyState
    icon="alert-circle-outline"
    title="Something went wrong"
    description={getErrorMessage(error)}
    action={onRetry ? { label: 'Try again', onPress: onRetry } : undefined}
  />
);
