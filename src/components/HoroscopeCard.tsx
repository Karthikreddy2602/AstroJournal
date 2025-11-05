import React from 'react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import {Horoscope} from '../utils/types';
import {COLORS} from '../utils/constants';

interface HoroscopeCardProps {
  horoscope: Horoscope | null;
  loading: boolean;
  zodiacSign: string;
}

export const HoroscopeCard: React.FC<HoroscopeCardProps> = ({
  horoscope,
  loading,
  zodiacSign,
}) => {
  if (loading) {
    return (
      <View style={styles.card}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading your horoscope...</Text>
      </View>
    );
  }

  if (!horoscope) {
    return (
      <View style={styles.card}>
        <Text style={styles.errorText}>No horoscope available</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Today's Horoscope</Text>
      <Text style={styles.zodiacSign}>{zodiacSign}</Text>
      <Text style={styles.description}>{horoscope.description}</Text>

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Mood</Text>
          <Text style={styles.detailValue}>{horoscope.mood}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Lucky Number</Text>
          <Text style={styles.detailValue}>{horoscope.lucky_number}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Lucky Time</Text>
          <Text style={styles.detailValue}>{horoscope.lucky_time}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Color</Text>
          <Text style={styles.detailValue}>{horoscope.color}</Text>
        </View>
      </View>

      <Text style={styles.dateRange}>{horoscope.date_range}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  zodiacSign: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 16,
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
    marginBottom: 20,
  },
  detailsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  detailItem: {
    width: '50%',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '600',
  },
  dateRange: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.error,
    textAlign: 'center',
  },
});

