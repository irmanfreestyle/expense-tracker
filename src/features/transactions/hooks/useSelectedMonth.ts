import { useTransactionStore } from '../store/transactionStore';

/** Month shared by Home and Analytics. */
export const useSelectedMonth = () => {
  const month = useTransactionStore((state) => state.selectedMonth);
  const setMonth = useTransactionStore((state) => state.setMonth);
  return { month, setMonth };
};

export const useTransactionRevision = () => useTransactionStore((state) => state.revision);
