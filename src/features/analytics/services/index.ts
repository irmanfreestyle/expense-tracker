import { getDatabase } from '@/core/database/client';

import { createSqliteAnalyticsRepository } from '../data/sqliteAnalytics.repository';
import { createAnalyticsService } from './analytics.service';

export const analyticsService = createAnalyticsService(createSqliteAnalyticsRepository(getDatabase));
