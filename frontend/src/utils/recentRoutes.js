/**
 * Everest Executive Limo LLC - Executive Route Memory Utility
 * Saves and restores frequent executive transfer itineraries for rapid 1-tap re-booking.
 * Ideal for frequent flyers, executive corporate travelers, and corporate executive assistants.
 */

const STORAGE_KEY = 'eel_recent_route';

export const saveRecentRoute = ({
  pickup = '',
  dropoff = '',
  service_type = 'Airport Transportation',
  airport_code = 'MDT',
  vehicle_preference = '2025 Lincoln Navigator L',
  passengers = 1,
  luggage = 1
}) => {
  if (!pickup && !dropoff) return;
  try {
    const payload = {
      pickup,
      dropoff,
      service_type,
      airport_code,
      vehicle_preference,
      passengers,
      luggage,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn("Unable to save recent executive route to localStorage", err);
  }
};

export const getRecentRoute = () => {
  try {
    const item = localStorage.getItem(STORAGE_KEY);
    if (!item) return null;
    const parsed = JSON.parse(item);
    // Expire route memory after 60 days
    if (Date.now() - (parsed.timestamp || 0) > 60 * 24 * 60 * 60 * 1000) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch (err) {
    return null;
  }
};

export const clearRecentRoute = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // noop
  }
};
