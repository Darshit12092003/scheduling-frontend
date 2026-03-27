import axios from 'axios';
import { API_BASE_URL } from '../config/constants';
import type {
  AvailabilitySlot,
  BookingLink,
  TimeSlot,
  Booking,
  PublicLinkData,
  BookingFormData,
  LoginCredentials,
  LoginResponse
} from '../types';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication API functions
export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

// Dashboard API functions
export const postAvailability = async (data: {
  date: string;
  startTime: string;
  endTime: string;
  hostId: string;
}): Promise<AvailabilitySlot> => {
  const response = await api.post('/availability', data);
  return response.data;
};

export const postBookingLink = async (hostId: string): Promise<BookingLink> => {
  const response = await api.post('/booking-links', { hostId });
  return response.data;
};

// Public booking API functions
export const getPublicLink = async (slug: string): Promise<PublicLinkData> => {
  const response = await api.get(`/public/${slug}`);
  return response.data;
};

export const getPublicAvailability = async (slug: string): Promise<AvailabilitySlot[]> => {
  const response = await api.get(`/public/${slug}/availability`);
  return response.data;
};

export const getPublicSlots = async (slug: string, date: string): Promise<TimeSlot[]> => {
  const response = await api.get(`/public/${slug}/slots`, {
    params: { date }
  });
  return response.data;
};

export const postBooking = async (slug: string, data: BookingFormData): Promise<Booking> => {
  const response = await api.post(`/public/${slug}/book`, data);
  return response.data;
};