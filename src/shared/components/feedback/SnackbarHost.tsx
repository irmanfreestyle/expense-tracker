import { Portal, Snackbar } from 'react-native-paper';

import { useUiStore } from '@/shared/stores/uiStore';

const SNACKBAR_DURATION_MS = 3000;

/** Mount once near the root. Driven by `useSnackbar()`. */
export const SnackbarHost = () => {
  const snackbar = useUiStore((state) => state.snackbar);
  const hideSnackbar = useUiStore((state) => state.hideSnackbar);

  return (
    <Portal>
      <Snackbar
        key={snackbar?.id}
        visible={snackbar !== null}
        onDismiss={hideSnackbar}
        duration={SNACKBAR_DURATION_MS}
      >
        {snackbar?.message}
      </Snackbar>
    </Portal>
  );
};
