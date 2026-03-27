import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPublicLink } from '../api/api';
import type { PublicLinkData } from '../types';

export const useBookingLink = (slug: string) => {
  const [bookingLink, setBookingLink] = useState<PublicLinkData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookingLink = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getPublicLink(slug);
        setBookingLink(data);
      } catch (err: any) {
        if (err.response?.status === 404) {
          navigate('/404');
          return;
        }
        setError('Failed to load booking page');
        console.error('Error fetching booking link:', err);
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchBookingLink();
    }
  }, [slug, navigate]);

  return { bookingLink, isLoading, error };
};