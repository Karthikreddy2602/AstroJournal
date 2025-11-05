import {ZodiacSign} from './types';

export const ZODIAC_SIGNS: {label: string; value: ZodiacSign}[] = [
  {label: 'Aries', value: 'aries'},
  {label: 'Taurus', value: 'taurus'},
  {label: 'Gemini', value: 'gemini'},
  {label: 'Cancer', value: 'cancer'},
  {label: 'Leo', value: 'leo'},
  {label: 'Virgo', value: 'virgo'},
  {label: 'Libra', value: 'libra'},
  {label: 'Scorpio', value: 'scorpio'},
  {label: 'Sagittarius', value: 'sagittarius'},
  {label: 'Capricorn', value: 'capricorn'},
  {label: 'Aquarius', value: 'aquarius'},
  {label: 'Pisces', value: 'pisces'},
];

export const STORAGE_KEYS = {
  SELECTED_ZODIAC_SIGN: '@AstroJournal:selectedZodiacSign',
  JOURNAL_ENTRIES: '@AstroJournal:journalEntries',
};

export const COLORS = {
  primary: '#6B46C1',
  primaryDark: '#553C9A',
  secondary: '#F59E0B',
  background: '#F9FAFB',
  card: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
};

