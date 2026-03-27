import { useState, useEffect } from 'react';
import { getPublicAvailability } from '../api/api';
import type { AvailabilitySlot } from '../types';

export const useAvailability = (slug: string) => {
  const [availableSlots, setAvailableSlots] = useState<AvailabilitySlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getPublicAvailability(slug);
        setAvailableSlots(data);
      } catch (err: any) {
        setError('Failed to load available dates');
        console.error('Error fetching availability:', err);
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchAvailability();
    }
  }, [slug]);

  const refetch = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getPublicAvailability(slug);
      setAvailableSlots(data);
    } catch (err: any) {
      setError('Failed to load available dates');
      console.error('Error fetching availability:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return { availableSlots, isLoading, error, refetch };
};