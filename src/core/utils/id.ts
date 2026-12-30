import { randomUUID } from 'expo-crypto';

import type { Id } from '@/core/types/common';

export const createId = (): Id => randomUUID();
