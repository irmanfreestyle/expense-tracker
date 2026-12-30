import { Button, Dialog, Portal, Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { useUiStore } from '@/shared/stores/uiStore';

/** Mount once near the root. Driven by `useConfirm()`. */
export const ConfirmDialogHost = () => {
  const theme = useAppTheme();
  const confirm = useUiStore((state) => state.confirm);
  const resolveConfirm = useUiStore((state) => state.resolveConfirm);

  const cancel = () => resolveConfirm(false);
  const accept = () => resolveConfirm(true);

  return (
    <Portal>
      <Dialog visible={confirm !== null} onDismiss={cancel}>
        <Dialog.Title>{confirm?.title}</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyMedium">{confirm?.message}</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={cancel}>Cancel</Button>
          <Button onPress={accept} textColor={confirm?.destructive ? theme.custom.expense : undefined}>
            {confirm?.confirmLabel ?? 'Confirm'}
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};
