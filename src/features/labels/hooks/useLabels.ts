import { useEffect, useMemo } from 'react';

import type { Id } from '@/core/types/common';

import type { Label } from '../domain/label.types';
import { useLabelStore } from '../store/labelStore';

/** Labels list; triggers the first load lazily. */
export const useLabels = () => {
  const labels = useLabelStore((state) => state.labels);
  const status = useLabelStore((state) => state.status);
  const error = useLabelStore((state) => state.error);
  const load = useLabelStore((state) => state.load);

  useEffect(() => {
    if (status === 'idle') void load();
  }, [status, load]);

  return {
    labels,
    error,
    reload: load,
    isInitialLoading: (status === 'idle' || status === 'loading') && labels.length === 0,
    isError: status === 'error',
  };
};

export const useLabelsById = (): ReadonlyMap<Id, Label> => {
  const { labels } = useLabels();
  return useMemo(() => new Map(labels.map((label) => [label.id, label])), [labels]);
};

export const useLabelRevision = () => useLabelStore((state) => state.revision);
