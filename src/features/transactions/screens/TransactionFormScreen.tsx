import { useLayoutEffect } from 'react';
import { KeyboardAvoidingView, StyleSheet } from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';

import type { RootStackScreenProps } from '@/core/navigation/types';
import { ErrorView } from '@/shared/components/feedback/ErrorView';
import { LoadingView } from '@/shared/components/feedback/LoadingView';
import { Screen } from '@/shared/components/layout/Screen';

import { TransactionEditor } from '../components/TransactionEditor';
import { useTransaction } from '../hooks/useTransaction';

export const TransactionFormScreen = ({ navigation, route }: RootStackScreenProps<'TransactionForm'>) => {
  const transactionId = route.params?.transactionId;
  const { status, data, error } = useTransaction(transactionId);
  const headerHeight = useHeaderHeight();

  useLayoutEffect(() => {
    navigation.setOptions({ title: transactionId ? 'Edit transaction' : 'New transaction' });
  }, [navigation, transactionId]);

  const renderContent = () => {
    // Only block on the first load: later re-fetches must not unmount the form and drop its state.
    if (status === 'loading' && data === undefined) return <LoadingView />;
    if (status === 'error' && data === undefined) return <ErrorView error={error} />;
    return (
      <TransactionEditor
        initial={data ?? undefined}
        onSaved={navigation.goBack}
        onCreateLabel={() => navigation.navigate('LabelForm')}
      />
    );
  };

  return (
    <Screen edges={['bottom']}>
      {/* Expo apps are edge-to-edge, so the window doesn't resize for the keyboard: pad the form up instead. */}
      <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={headerHeight} style={styles.root}>
        {renderContent()}
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
});
