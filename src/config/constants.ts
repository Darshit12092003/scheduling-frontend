// Hardcoded host ID - coordinate with backend seeded data
export const HARDCODED_HOST_ID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';

// API base URL from environment
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Time slots for availability picker (every 30 minutes)
export const TIME_SLOTS = Array.from({ length: 48 }, (_, i) => {
  const hours = Math.floor(i / 2);
  const minutes = (i % 2) * 30;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
});

// Default time values
export const DEFAULT_START_TIME = '09:00';
export const DEFAULT_END_TIME = '17:00';