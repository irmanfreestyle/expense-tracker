import { create } from 'zustand';

import type { AsyncStatus, Id } from '@/core/types/common';

import type { LabelInput } from '../domain/label.schema';
import type { Label } from '../domain/label.types';
import { labelService } from '../services';

interface LabelState {
  labels: Label[];
  status: AsyncStatus;
  error: unknown;
  /** Increments after every successful mutation so dependents (e.g. analytics) can refresh. */
  revision: number;
  load: () => Promise<void>;
  create: (input: LabelInput) => Promise<Label>;
  update: (id: Id, input: LabelInput) => Promise<Label>;
  remove: (id: Id) => Promise<void>;
}

export const useLabelStore = create<LabelState>()((set, get) => {
  const refreshAfterMutation = async () => {
    await get().load();
    set((state) => ({ revision: state.revision + 1 }));
  };

  return {
    labels: [],
    status: 'idle',
    error: undefined,
    revision: 0,

    load: async () => {
      set({ status: 'loading', error: undefined });
      try {
        set({ labels: await labelService.list(), status: 'ready' });
      } catch (error) {
        set({ status: 'error', error });
      }
    },

    create: async (input) => {
      const label = await labelService.create(input);
      await refreshAfterMutation();
      return label;
    },

    update: async (id, input) => {
      const label = await labelService.update(id, input);
      await refreshAfterMutation();
      return label;
    },

    remove: async (id) => {
      await labelService.remove(id);
      await refreshAfterMutation();
    },
  };
});
