import { useUiStore } from '@/shared/stores/uiStore';

/** Returns `confirm(options) => Promise<boolean>` backed by the global ConfirmDialogHost. */
export const useConfirm = () => useUiStore((state) => state.requestConfirm);
