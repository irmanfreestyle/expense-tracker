import { useUiStore } from '@/shared/stores/uiStore';

export const useSnackbar = () => useUiStore((state) => state.showSnackbar);
