import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {JournalEntry} from '../utils/types';
import {COLORS} from '../utils/constants';
import {formatDate} from '../utils/dateUtils';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

export const JournalEntryCard: React.FC<JournalEntryCardProps> = ({entry}) => {
  const entryDate = new Date(entry.date);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.date}>{formatDate(entryDate)}</Text>
        <Text style={styles.zodiacSign}>{entry.zodiacSign}</Text>
      </View>
      <Text style={styles.content}>{entry.content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  zodiacSign: {
    fontSize: 12,
    color: COLORS.primary,
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
});

