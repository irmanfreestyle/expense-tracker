import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { applyKey, evaluate, hasPendingOperation, type CalculatorKey } from '../domain/calculator';

interface UseCalculatorOptions {
  initialExpression?: string;
  onResultChange?: (result: number) => void;
}

export interface CalculatorController {
  expression: string;
  result: number;
  hasOperation: boolean;
  press: (key: CalculatorKey) => void;
}

export const useCalculator = ({ initialExpression = '', onResultChange }: UseCalculatorOptions = {}): CalculatorController => {
  const [expression, setExpression] = useState(initialExpression);
  const expressionRef = useRef(initialExpression);
  const onResultChangeRef = useRef(onResultChange);

  useEffect(() => {
    onResultChangeRef.current = onResultChange;
  }, [onResultChange]);

  const press = useCallback((key: CalculatorKey) => {
    const next = applyKey(expressionRef.current, key);
    if (next === expressionRef.current) return;
    expressionRef.current = next;
    setExpression(next);
    onResultChangeRef.current?.(evaluate(next));
  }, []);

  const result = useMemo(() => evaluate(expression), [expression]);

  return { expression, result, hasOperation: hasPendingOperation(expression), press };
};
