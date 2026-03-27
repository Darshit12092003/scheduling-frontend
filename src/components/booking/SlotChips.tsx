import React from 'react';
import type { TimeSlot } from '../../types';

interface SlotChipsProps {
  slots: TimeSlot[];
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  isLoading: boolean;
}

export const SlotChips: React.FC<SlotChipsProps> = ({
  slots,
  selectedTime,
  onTimeSelect,
  isLoading
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Times</h3>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Times</h3>
        <p className="text-gray-500 text-center py-8">
          No available times for this date.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Times</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {slots.map((slot) => (
          <button
            key={slot.time}
            onClick={() => onTimeSelect(slot.time)}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${selectedTime === slot.time
                ? 'bg-indigo-600 text-white border-2 border-indigo-600'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
              }
            `}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );
};