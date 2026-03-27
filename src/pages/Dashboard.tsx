import React, { useCallback, useEffect, useState, useMemo } from "react";
import { format } from "date-fns";
import { useAuth } from "../contexts/AuthContext";
import { DatePickerSection } from "../components/dashboard/DatePickerSection";
import { TimeRangePicker } from "../components/dashboard/TimeRangePicker";
import { SlotList } from "../components/dashboard/SlotList";
import { GenerateLinkSection } from "../components/dashboard/GenerateLinkSection";
import { Toast } from "../components/ui/Toast";
import { postAvailability, postBookingLink } from "../api/api";
import { DEFAULT_START_TIME, DEFAULT_END_TIME } from "../config/constants";
import type { AvailabilitySlot, BookingLink } from "../types";

export const Dashboard: React.FC = () => {
  const { hostId, hostName, logout } = useAuth();

  // Form state
  const [selectedDate, setSelectedDate] = useState<Date | null | any>(null);
  const [startTime, setStartTime] = useState(DEFAULT_START_TIME);
  const [endTime, setEndTime] = useState(DEFAULT_END_TIME);

  // Data state
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [bookingLinks, setBookingLinks] = useState<BookingLink[]>([]);

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingLink, setIsGeneratingLink] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [timeError, setTimeError] = useState<string>("");

  useEffect(() => {
    console.log("selectedDate ---------------", selectedDate);
  }, [selectedDate]);

  const handleDateChange = useCallback((date: Date) => {
    console.log("date ---------------", date);
    setSelectedDate(date);
  }, []);

  // Validation
  const validateTimeRange = () => {
    if (startTime >= endTime) {
      setTimeError("End time must be after start time");
      return false;
    }
    setTimeError("");
    return true;
  };

  // Memoized validation result for button disabled state
  const isTimeRangeValid = useMemo(() => {
    return startTime < endTime;
  }, [startTime, endTime]);

  // Save availability
  const handleSaveAvailability = async () => {
    console.log("hostId ---------------", hostId);
    if (!selectedDate || !validateTimeRange() || !hostId) {
      return;
    }

    try {
      setIsLoading(true);
      const dateString = format(selectedDate, "yyyy-MM-dd");

      const newSlot = await postAvailability({
        date: dateString,
        startTime,
        endTime,
        hostId,
      });

      setSlots((prev) => [...prev, newSlot]);
      setToast({
        message: "Availability saved successfully!",
        type: "success",
      });

      // Reset form
      setSelectedDate(null);
      setStartTime(DEFAULT_START_TIME);
      setEndTime(DEFAULT_END_TIME);
    } catch (error: any) {
      console.error("Error saving availability:", error);
      setToast({
        message: error.response?.data?.message || "Failed to save availability",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Generate booking link
  const handleGenerateLink = async () => {
    if (!hostId) return;

    try {
      setIsGeneratingLink(true);
      const newLink = await postBookingLink(hostId);

      // Create full URL
      const fullUrl = `${window.location.origin}/book/${newLink.slug}`;
      const linkWithUrl = { ...newLink, url: fullUrl };

      setBookingLinks((prev) => [...prev, linkWithUrl]);
      setToast({
        message: "Booking link generated successfully!",
        type: "success",
      });
    } catch (error: any) {
      console.error("Error generating link:", error);
      setToast({
        message:
          error.response?.data?.message || "Failed to generate booking link",
        type: "error",
      });
    } finally {
      setIsGeneratingLink(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with user info and logout */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                Host Dashboard
              </h1>
              <p className="text-gray-600">
                Welcome back, {hostName || "Host"}! Manage your availability and
                create booking links
              </p>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="space-y-8">
          {/* Set Availability Section */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Set Your Availability
            </h2>

            <div className="space-y-6">
              {/* <DatePickerSection
                selectedDate={selectedDate}
                onDateChange={(e) => setSelectedDate(e)}
              /> */}

              <DatePickerSection
                selectedDate={selectedDate}
                onDateChange={handleDateChange}
              />
              {selectedDate && (
                <>
                  <TimeRangePicker
                    startTime={startTime}
                    endTime={endTime}
                    onStartTimeChange={setStartTime}
                    onEndTimeChange={setEndTime}
                    error={timeError}
                  />

                  <div className="flex justify-center">
                    <button
                      onClick={handleSaveAvailability}
                      disabled={isLoading || !isTimeRangeValid}
                      className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                      {isLoading ? "Saving..." : "Save Availability"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Saved Slots Section */}
          <SlotList slots={slots} />

          {/* Generate Link Section */}
          <GenerateLinkSection
            bookingLinks={bookingLinks}
            onGenerateLink={handleGenerateLink}
            isLoading={isGeneratingLink}
          />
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
