import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { AvailabilityCalendar } from "../components/booking/AvailabilityCalendar";
import { SlotChips } from "../components/booking/SlotChips";
import { BookingForm } from "../components/booking/BookingForm";
import { ConfirmationScreen } from "../components/booking/ConfirmationScreen";
import { Toast } from "../components/ui/Toast";
import { useBookingLink } from "../hooks/useBookingLink";
import { useAvailability } from "../hooks/useAvailability";
import { useSlots } from "../hooks/useSlots";
import { postBooking } from "../api/api";
import type { Booking } from "../types";

export const BookingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Data hooks
  const { bookingLink, isLoading: isLoadingLink } = useBookingLink(slug || "");
  const { availableSlots, isLoading: isLoadingAvailability } = useAvailability(
    slug || "",
  );

  // Form state
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(
    null,
  );

  // UI state
  const [isBooking, setIsBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string>("");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Slots for selected date
  const selectedDateString = selectedDate
    ? format(selectedDate, "yyyy-MM-dd")
    : null;
  const {
    slots,
    isLoading: isLoadingSlots,
    removeSlot,
  } = useSlots(slug || "", selectedDateString);

  // Handle date selection
  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
    setBookingError("");
  };

  // Handle time selection
  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setBookingError("");
  };

  // Handle booking submission
  const handleBookingSubmit = async (formData: {
    visitorName: string;
    visitorEmail: string;
  }) => {
    if (!selectedDate || !selectedTime || !slug) return;

    try {
      setIsBooking(true);
      setBookingError("");

      const bookingData = {
        date: format(selectedDate, "yyyy-MM-dd"),
        time: selectedTime,
        visitorName: formData.visitorName,
        visitorEmail: formData.visitorEmail,
      };

      const booking = await postBooking(slug, bookingData);

      // Remove the booked slot from the UI
      removeSlot(selectedTime);

      // Show confirmation
      setConfirmedBooking(booking);
    } catch (error: any) {
      console.error("Booking error:", error);

      if (error.response?.status === 409) {
        setBookingError(
          "This slot was just taken. Please choose another time.",
        );
        removeSlot(selectedTime);
        setSelectedTime(null);
      } else {
        setBookingError(
          error.response?.data?.message ||
            "Failed to book the slot. Please try again.",
        );
      }
    } finally {
      setIsBooking(false);
    }
  };

  // Loading state
  if (isLoadingLink) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking page...</p>
        </div>
      </div>
    );
  }

  // Show confirmation screen after successful booking
  if (confirmedBooking) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <ConfirmationScreen
            bookedDate={confirmedBooking.bookedDate}
            bookedTime={confirmedBooking.bookedTime}
            visitorName={confirmedBooking.visitorName}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Book a time with {bookingLink?.host.name || "Host"}
          </h1>
          <p className="text-gray-600">Select your preferred date and time</p>
        </div>

        <div className="space-y-8">
          {/* Step 1: Date Selection */}
          <AvailabilityCalendar
            availableSlots={availableSlots}
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            isLoading={isLoadingAvailability}
          />

          {/* Step 2: Time Selection */}
          {selectedDate && (
            <SlotChips
              slots={slots}
              selectedTime={selectedTime}
              onTimeSelect={handleTimeSelect}
              isLoading={isLoadingSlots}
            />
          )}

          {/* Step 3: Booking Form */}
          {selectedDate && selectedTime && (
            <BookingForm
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onSubmit={handleBookingSubmit}
              isLoading={isBooking}
              error={bookingError}
            />
          )}
        </div>
      </div>

      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};
