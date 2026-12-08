// Topic categories and the combined article list used by the app.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }
import { MAINTENANCE_LESSONS } from './guides-maintenance.js';
import { INSURANCE_LESSONS } from './guides-insurance.js';
import { FINANCE_LESSONS } from './guides-finance.js';
import { ELECTRIC_LESSONS } from './guides-electric.js';

export const CATEGORIES = ['maintenance', 'insurance', 'finance', 'electric'];

export const LESSONS = [
  ...MAINTENANCE_LESSONS,
  ...INSURANCE_LESSONS,
  ...FINANCE_LESSONS,
  ...ELECTRIC_LESSONS,
];
