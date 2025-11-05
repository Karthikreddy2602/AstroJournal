export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getDateKey = (date: Date = new Date()): string => {
  return date.toISOString().split('T')[0];
};

export const isToday = (dateString: string): boolean => {
  return dateString === getDateKey();
};

