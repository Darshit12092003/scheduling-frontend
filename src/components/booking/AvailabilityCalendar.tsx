import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import type { AvailabilitySlot } from '../../types';

interface AvailabilityCalendarProps {
  availableSlots: AvailabilitySlot[];
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
  isLoading: boolean;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  availableSlots,
  selectedDate,
  onDateChange,
  isLoading
}) => {
  const today = new Date();
  
  // Create set of available dates for quick lookup
  const availableDates = new Set(
    availableSlots.map(slot => slot.slotDate)
  );

  const tileDisabled = ({ date }: { date: Date }) => {
    const dateString = date.toISOString().split('T')[0];
    return date < today || !availableDates.has(dateString);
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const dateString = date.toISOString().split('T')[0];
    
    if (selectedDate && date.toDateString() === selectedDate.toDateString()) {
      return 'bg-indigo-600 text-white hover:bg-indigo-700';
    }
    
    if (availableDates.has(dateString)) {
      return 'bg-green-100 text-green-800 hover:bg-green-200';
    }
    
    return 'text-gray-400';
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select a Date</h3>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Select a Date</h3>
      <div className="flex justify-center">
        <Calendar
          onChange={(value) => {
            if (value instanceof Date) {
              onDateChange(value);
            }
          }}
          value={selectedDate}
          tileDisabled={tileDisabled}
          tileClassName={tileClassName}
          className="border-none shadow-none"
        />
      </div>
      <div className="mt-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
          <span>Available dates</span>
        </div>
      </div>
    </div>
  );
};