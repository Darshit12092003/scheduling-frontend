import React from 'react';
import { format, parseISO } from 'date-fns';
import type { AvailabilitySlot } from '../../types';

interface SlotListProps {
  slots: AvailabilitySlot[];
}

export const SlotList: React.FC<SlotListProps> = ({ slots }) => {
  if (slots.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Saved Slots</h3>
        <p className="text-gray-500 text-center py-8">
          No availability saved yet in this session.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Saved Slots</h3>
      <div className="space-y-3">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100"
          >
            <div>
              <p className="font-medium text-gray-900">
                {format(parseISO(slot.slotDate), 'EEEE, d MMMM yyyy')}
              </p>
              <p className="text-sm text-gray-600">
                {slot.startTime} – {slot.endTime}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};