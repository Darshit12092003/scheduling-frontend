import { useState, useEffect } from 'react';
import { getPublicSlots } from '../api/api';
import type { TimeSlot } from '../types';

export const useSlots = (slug: string, date: string | null) => {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSlots = async () => {
      if (!slug || !date) {
        setSlots([]);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const data = await getPublicSlots(slug, date);
        setSlots(data);
      } catch (err: any) {
        setError('Failed to load available time slots');
        console.error('Error fetching slots:', err);
        setSlots([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSlots();
  }, [slug, date]);

  const removeSlot = (timeToRemove: string) => {
    setSlots(prev => prev.filter(slot => slot.time !== timeToRemove));
  };

  return { slots, isLoading, error, removeSlot };
};