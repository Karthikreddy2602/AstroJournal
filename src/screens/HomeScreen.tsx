import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {ZodiacSelector} from '../components/ZodiacSelector';
import {HoroscopeCard} from '../components/HoroscopeCard';
import {useApp} from '../store/AppContext';
import {COLORS} from '../utils/constants';
import {formatDate, getDateKey} from '../utils/dateUtils';
import {ZODIAC_SIGNS} from '../utils/constants';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const {state, setZodiacSign, loadHoroscope} = useApp();
  const [refreshing, setRefreshing] = React.useState(false);

  const today = formatDate(new Date());
  const zodiacLabel =
    ZODIAC_SIGNS.find(s => s.value === state.selectedZodiacSign)?.label ||
    'Aries';

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHoroscope();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={styles.header}>
          <Text style={styles.title}>Astro Journal</Text>
          <Text style={styles.date}>{today}</Text>
        </View>

        <ZodiacSelector
          selectedSign={state.selectedZodiacSign}
          onSelect={setZodiacSign}
        />

        <HoroscopeCard
          horoscope={state.horoscope}
          loading={state.loading}
          zodiacSign={zodiacLabel}
        />

        {state.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{state.error}</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.journalButton}
          onPress={() => navigation.navigate('Journal' as never)}>
          <Text style={styles.journalButtonText}>Write Journal</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  date: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  errorContainer: {
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 8,
    marginVertical: 12,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 14,
    textAlign: 'center',
  },
  journalButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  journalButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

