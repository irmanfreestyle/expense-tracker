import { create } from 'zustand';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
}

interface PendingConfirm extends ConfirmOptions {
  resolve: (confirmed: boolean) => void;
}

interface SnackbarMessage {
  id: number;
  message: string;
}

interface UiState {
  snackbar: SnackbarMessage | null;
  confirm: PendingConfirm | null;
  showSnackbar: (message: string) => void;
  hideSnackbar: () => void;
  requestConfirm: (options: ConfirmOptions) => Promise<boolean>;
  resolveConfirm: (confirmed: boolean) => void;
}

export const useUiStore = create<UiState>()((set, get) => ({
  snackbar: null,
  confirm: null,

  showSnackbar: (message) => set({ snackbar: { id: Date.now(), message } }),
  hideSnackbar: () => set({ snackbar: null }),

  requestConfirm: (options) =>
    new Promise<boolean>((resolve) => {
      get().confirm?.resolve(false); // never leave a previous request hanging
      set({ confirm: { ...options, resolve } });
    }),

  resolveConfirm: (confirmed) => {
    get().confirm?.resolve(confirmed);
    set({ confirm: null });
  },
}));
