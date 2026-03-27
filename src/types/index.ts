export interface AvailabilitySlot {
  id: string;
  slotDate: string;
  startTime: string;
  endTime: string;
}

export interface BookingLink {
  id: string;
  slug: string;
  url: string;
}

export interface TimeSlot {
  time: string;
}

export interface Booking {
  id: string;
  bookedDate: string;
  bookedTime: string;
  visitorName: string;
  visitorEmail: string;
}

export interface PublicLinkData {
  id: string;
  slug: string;
  host: {
    name: string;
  };
}

export interface BookingFormData {
  date: string;
  time: string;
  visitorName: string;
  visitorEmail: string;
}

// Authentication types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  hostId: string;
  host: {
    id: string;
    name: string;
    email: string;
  };
}

export interface AuthContextType {
  isAuthenticated: boolean;
  accessToken: string | null;
  hostId: string | null;
  hostName: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  loading: boolean;
}