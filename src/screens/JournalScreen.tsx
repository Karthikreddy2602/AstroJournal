import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useApp} from '../store/AppContext';
import {JournalEntryCard} from '../components/JournalEntryCard';
import {COLORS} from '../utils/constants';
import {getDateKey, formatDate} from '../utils/dateUtils';
import {getTodaysJournalEntry, getJournalEntries} from '../services/journalService';

export const JournalScreen: React.FC = () => {
  const {state, saveJournal, loadJournalEntries} = useApp();
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [previousEntries, setPreviousEntries] = useState(
    state.journalEntries.filter(e => e.date !== getDateKey()),
  );

  useEffect(() => {
    loadTodaysEntry();
    loadPreviousEntries();
  }, []);

  useEffect(() => {
    // Update previous entries when state changes
    const today = getDateKey();
    const previous = state.journalEntries
      .filter(e => e.date !== today)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 10);
    setPreviousEntries(previous);
  }, [state.journalEntries]);

  const loadTodaysEntry = async () => {
    const entry = await getTodaysJournalEntry();
    if (entry) {
      setContent(entry.content);
    }
  };

  const loadPreviousEntries = async () => {
    const entries = await getJournalEntries();
    const today = getDateKey();
    const previous = entries
      .filter(e => e.date !== today)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 10); // Show last 10 entries
    setPreviousEntries(previous);
  };

  const handleSave = async () => {
    if (!content.trim()) {
      Alert.alert('Empty Entry', 'Please write something before saving.');
      return;
    }

    try {
      setSaving(true);
      await saveJournal(content.trim());
      Alert.alert('Success', 'Journal entry saved!');
      await loadPreviousEntries();
    } catch (error) {
      Alert.alert('Error', 'Failed to save journal entry. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Journal Entry</Text>
            <Text style={styles.date}>{formatDate(new Date())}</Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Write your thoughts here..."
              placeholderTextColor={COLORS.textSecondary}
              multiline
              value={content}
              onChangeText={setContent}
              textAlignVertical="top"
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, saving && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={saving}>
            <Text style={styles.saveButtonText}>
              {saving ? 'Saving...' : 'Save Entry'}
            </Text>
          </TouchableOpacity>

          {previousEntries.length > 0 && (
            <View style={styles.previousEntriesContainer}>
              <Text style={styles.previousEntriesTitle}>Previous Entries</Text>
              {previousEntries.map(entry => (
                <JournalEntryCard key={entry.id} entry={entry} />
              ))}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  date: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  inputContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    minHeight: 200,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 32,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  previousEntriesContainer: {
    marginTop: 24,
  },
  previousEntriesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
});

