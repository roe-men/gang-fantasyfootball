import { StatOption } from '../types/index';

const formatCurrency = (value: number | null) =>
  value !== null ? '$' + Number(value).toLocaleString('en-US', { maximumFractionDigits: 0 }) : '-';

export const STAT_OPTIONS: StatOption[] = [
  {
    key: 'lifetime_earnings',
    label: 'Lifetime Earnings',
    format: formatCurrency
  }
];
