import { getDatabase } from '@/core/database/client';

import { createSqliteLabelRepository } from '../data/sqliteLabel.repository';
import { createLabelService } from './label.service';

/** Wired instance. Tests construct their own with `createLabelService(fakeRepository)`. */
export const labelService = createLabelService(createSqliteLabelRepository(getDatabase));
