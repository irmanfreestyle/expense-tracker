import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState, type PropsWithChildren } from 'react';

import { getDatabase } from '@/core/database/client';
import { ErrorView } from '@/shared/components/feedback/ErrorView';
import { useAsync } from '@/shared/hooks/useAsync';

// Keep the native splash screen up until the database is open and migrated.
void SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ fade: true, duration: 300 });

/** Opens and migrates the database before rendering the app; the splash screen covers the wait. */
export const DatabaseProvider = ({ children }: PropsWithChildren) => {
  const [attempt, setAttempt] = useState(0);
  const { status, error } = useAsync(getDatabase, [attempt]);
  const settled = status !== 'loading';

  useEffect(() => {
    if (settled) SplashScreen.hide();
  }, [settled]);

  if (status === 'error') return <ErrorView error={error} onRetry={() => setAttempt((count) => count + 1)} />;
  if (status !== 'ready') return null;
  return children;
};
