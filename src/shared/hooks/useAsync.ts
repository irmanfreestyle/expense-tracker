import { useEffect, useState, type DependencyList } from 'react';

import type { AsyncStatus } from '@/core/types/common';

export interface AsyncState<T> {
  status: AsyncStatus;
  /** Last successful value; kept while a newer run is loading so screens don't flash. */
  data: T | undefined;
  error: unknown;
}

interface Settled<T> {
  deps: DependencyList;
  status: 'ready' | 'error';
  data: T | undefined;
  error: unknown;
}

const sameDeps = (a: DependencyList, b: DependencyList) =>
  a.length === b.length && a.every((value, index) => Object.is(value, b[index]));

/**
 * Runs `loader` whenever `deps` change and exposes its lifecycle.
 * `status` is derived: a run is "loading" until a result settles for the current deps.
 * Results from superseded runs are ignored.
 */
export function useAsync<T>(loader: () => Promise<T>, deps: DependencyList): AsyncState<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    let active = true;
    const runDeps = deps;
    loader().then(
      (data) => {
        if (active) setSettled({ deps: runDeps, status: 'ready', data, error: undefined });
      },
      (error: unknown) => {
        if (active) setSettled((previous) => ({ deps: runDeps, status: 'error', data: previous?.data, error }));
      },
    );
    return () => {
      active = false;
    };
    // `deps` is the explicit dependency contract of this hook.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const isCurrent = settled !== null && sameDeps(settled.deps, deps);
  return {
    status: isCurrent ? settled.status : 'loading',
    data: settled?.data,
    error: isCurrent ? settled.error : undefined,
  };
}
