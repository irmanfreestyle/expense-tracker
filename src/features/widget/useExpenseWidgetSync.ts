import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useTransactionRevision } from '@/features/transactions';

import { syncExpenseWidget } from './syncExpenseWidget';

/** Keeps the widget current: on launch, after every transaction change, and on return to the app. */
export const useExpenseWidgetSync = () => {
  const revision = useTransactionRevision();

  useEffect(() => {
    void syncExpenseWidget();
  }, [revision]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void syncExpenseWidget();
    });
    return () => subscription.remove();
  }, []);
};
