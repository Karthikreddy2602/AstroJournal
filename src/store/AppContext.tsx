import React, {createContext, useContext, useReducer, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AppState,
  ZodiacSign,
  Horoscope,
  JournalEntry,
} from '../utils/types';
import {STORAGE_KEYS, ZODIAC_SIGNS} from '../utils/constants';
import {fetchHoroscope} from '../services/horoscopeService';
import {
  getJournalEntries,
  getTodaysJournalEntry,
  saveJournalEntry,
} from '../services/journalService';
import {getDateKey} from '../utils/dateUtils';

type AppAction =
  | {type: 'SET_LOADING'; payload: boolean}
  | {type: 'SET_ERROR'; payload: string | null}
  | {type: 'SET_ZODIAC_SIGN'; payload: ZodiacSign}
  | {type: 'SET_HOROSCOPE'; payload: Horoscope}
  | {type: 'SET_JOURNAL_ENTRIES'; payload: JournalEntry[]}
  | {type: 'ADD_JOURNAL_ENTRY'; payload: JournalEntry}
  | {type: 'UPDATE_JOURNAL_ENTRY'; payload: JournalEntry};

const initialState: AppState = {
  selectedZodiacSign: 'aries',
  horoscope: null,
  journalEntries: [],
  loading: false,
  error: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return {...state, loading: action.payload};
    case 'SET_ERROR':
      return {...state, error: action.payload};
    case 'SET_ZODIAC_SIGN':
      return {...state, selectedZodiacSign: action.payload};
    case 'SET_HOROSCOPE':
      return {...state, horoscope: action.payload};
    case 'SET_JOURNAL_ENTRIES':
      return {...state, journalEntries: action.payload};
    case 'ADD_JOURNAL_ENTRY':
      return {
        ...state,
        journalEntries: [...state.journalEntries, action.payload],
      };
    case 'UPDATE_JOURNAL_ENTRY':
      return {
        ...state,
        journalEntries: state.journalEntries.map(entry =>
          entry.id === action.payload.id ? action.payload : entry,
        ),
      };
    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  setZodiacSign: (sign: ZodiacSign) => Promise<void>;
  loadHoroscope: () => Promise<void>;
  loadJournalEntries: () => Promise<void>;
  saveJournal: (content: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load saved zodiac sign and journal entries on mount
  useEffect(() => {
    const initialize = async () => {
      try {
        // Load saved zodiac sign
        const savedSign = await AsyncStorage.getItem(
          STORAGE_KEYS.SELECTED_ZODIAC_SIGN,
        );
        if (savedSign) {
          const sign = savedSign as ZodiacSign;
          dispatch({type: 'SET_ZODIAC_SIGN', payload: sign});
          // Load horoscope for saved sign
          await loadHoroscopeForSign(sign);
        } else {
          // Default to first sign
          await loadHoroscopeForSign('aries');
        }

        // Load journal entries
        await loadJournalEntries();
      } catch (error) {
        dispatch({
          type: 'SET_ERROR',
          payload: 'Failed to initialize app',
        });
      }
    };

    initialize();
  }, []);

  const loadHoroscopeForSign = async (sign: ZodiacSign) => {
    try {
      dispatch({type: 'SET_LOADING', payload: true});
      dispatch({type: 'SET_ERROR', payload: null});
      const horoscope = await fetchHoroscope(sign, 'today', true);
      dispatch({type: 'SET_HOROSCOPE', payload: horoscope});
      // Clear any previous errors if we successfully got horoscope (even if fallback)
      if (horoscope) {
        dispatch({type: 'SET_ERROR', payload: null});
      }
    } catch (error) {
      console.error('Error in loadHoroscopeForSign:', error);
      dispatch({
        type: 'SET_ERROR',
        payload: 'Unable to load horoscope. Showing offline content.',
      });
      // Still try to show fallback
      try {
        const fallback = await fetchHoroscope(sign, 'today', true);
        if (fallback) {
          dispatch({type: 'SET_HOROSCOPE', payload: fallback});
        }
      } catch (fallbackError) {
        console.error('Fallback also failed:', fallbackError);
      }
    } finally {
      dispatch({type: 'SET_LOADING', payload: false});
    }
  };

  const setZodiacSign = async (sign: ZodiacSign) => {
    try {
      dispatch({type: 'SET_ZODIAC_SIGN', payload: sign});
      await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_ZODIAC_SIGN, sign);
      await loadHoroscopeForSign(sign);
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Failed to save zodiac sign',
      });
    }
  };

  const loadHoroscope = async () => {
    await loadHoroscopeForSign(state.selectedZodiacSign);
  };

  const loadJournalEntries = async () => {
    try {
      const entries = await getJournalEntries();
      dispatch({type: 'SET_JOURNAL_ENTRIES', payload: entries});
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Failed to load journal entries',
      });
    }
  };

  const saveJournal = async (content: string) => {
    try {
      const today = getDateKey();
      const existingEntry = await getTodaysJournalEntry();

      const entry: JournalEntry = {
        id: existingEntry?.id || `${today}-${Date.now()}`,
        date: today,
        content,
        zodiacSign: state.selectedZodiacSign,
        createdAt: existingEntry?.createdAt || Date.now(),
      };

      await saveJournalEntry(entry);
      if (existingEntry) {
        dispatch({type: 'UPDATE_JOURNAL_ENTRY', payload: entry});
      } else {
        dispatch({type: 'ADD_JOURNAL_ENTRY', payload: entry});
      }
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Failed to save journal entry',
      });
      throw error;
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        setZodiacSign,
        loadHoroscope,
        loadJournalEntries,
        saveJournal,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

