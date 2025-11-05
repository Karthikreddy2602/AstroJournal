import AsyncStorage from '@react-native-async-storage/async-storage';
import {JournalEntry} from '../utils/types';
import {STORAGE_KEYS} from '../utils/constants';
import {getDateKey} from '../utils/dateUtils';

export const saveJournalEntry = async (
  entry: JournalEntry,
): Promise<void> => {
  try {
    const entries = await getJournalEntries();
    const existingIndex = entries.findIndex(e => e.id === entry.id);

    if (existingIndex >= 0) {
      entries[existingIndex] = entry;
    } else {
      entries.push(entry);
    }

    await AsyncStorage.setItem(
      STORAGE_KEYS.JOURNAL_ENTRIES,
      JSON.stringify(entries),
    );
  } catch (error) {
    console.error('Error saving journal entry:', error);
    throw error;
  }
};

export const getJournalEntries = async (): Promise<JournalEntry[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.JOURNAL_ENTRIES);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error getting journal entries:', error);
    return [];
  }
};

export const getJournalEntryByDate = async (
  date: string,
): Promise<JournalEntry | null> => {
  try {
    const entries = await getJournalEntries();
    return entries.find(e => e.date === date) || null;
  } catch (error) {
    console.error('Error getting journal entry by date:', error);
    return null;
  }
};

export const getTodaysJournalEntry = async (): Promise<JournalEntry | null> => {
  const today = getDateKey();
  return getJournalEntryByDate(today);
};

export const deleteJournalEntry = async (id: string): Promise<void> => {
  try {
    const entries = await getJournalEntries();
    const filtered = entries.filter(e => e.id !== id);
    await AsyncStorage.setItem(
      STORAGE_KEYS.JOURNAL_ENTRIES,
      JSON.stringify(filtered),
    );
  } catch (error) {
    console.error('Error deleting journal entry:', error);
    throw error;
  }
};

