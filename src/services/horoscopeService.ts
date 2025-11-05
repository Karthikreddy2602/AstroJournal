import {ZodiacSign, Horoscope} from '../utils/types';

const HOROSCOPE_API_URL = 'https://aztro.sameerkumar.website';

// Fallback horoscope data in case API fails
const getFallbackHoroscope = (sign: ZodiacSign): Horoscope => {
  const signLabels: Record<ZodiacSign, string> = {
    aries: 'Aries',
    taurus: 'Taurus',
    gemini: 'Gemini',
    cancer: 'Cancer',
    leo: 'Leo',
    virgo: 'Virgo',
    libra: 'Libra',
    scorpio: 'Scorpio',
    sagittarius: 'Sagittarius',
    capricorn: 'Capricorn',
    aquarius: 'Aquarius',
    pisces: 'Pisces',
  };

  return {
    date_range: 'Today',
    current_date: new Date().toISOString().split('T')[0],
    description: `Today brings new opportunities for ${signLabels[sign]}. Trust your instincts and embrace the changes coming your way. The universe is aligning in your favor, so stay positive and open to new experiences.`,
    compatibility: 'Leo',
    mood: 'Optimistic',
    color: 'Gold',
    lucky_number: String(Math.floor(Math.random() * 10) + 1),
    lucky_time: '2 PM',
  };
};

export const fetchHoroscope = async (
  sign: ZodiacSign,
  day: 'today' | 'tomorrow' | 'yesterday' = 'today',
  useFallback: boolean = true,
): Promise<Horoscope> => {
  try {
    // Aztro API expects POST with sign and day as query parameters
    // Try with query parameters (standard format for aztro API)
    const url = `${HOROSCOPE_API_URL}?sign=${sign}&day=${day}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Check if response is ok
    if (!response.ok) {
      const errorText = await response.text();
      console.warn(`API returned status ${response.status}: ${errorText}`);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Validate response structure
    if (data && (data.description || data.horoscope)) {
      // Some APIs return 'horoscope' instead of 'description'
      if (data.horoscope && !data.description) {
        return {
          ...data,
          description: data.horoscope,
        };
      }
      return data;
    } else {
      throw new Error('Invalid response format from API');
    }
  } catch (error) {
    console.error('Error fetching horoscope:', error);
    
    // Log the error for debugging
    if (error instanceof Error) {
      console.error('Error details:', error.message);
    }
    
    // Use fallback if enabled
    if (useFallback) {
      console.log('Using fallback horoscope data for', sign);
      return getFallbackHoroscope(sign);
    }
    
    throw error;
  }
};

