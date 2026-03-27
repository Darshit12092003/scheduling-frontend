import React from 'react';
import { format } from 'date-fns';

interface ConfirmationScreenProps {
  bookedDate: string;
  bookedTime: string;
  visitorName: string;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  bookedDate,
  bookedTime,
  visitorName
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
      <div className="mb-6">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          You're booked!
        </h2>
        
        <p className="text-gray-600">
          Hi {visitorName}, your appointment has been confirmed.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-green-900 mb-2">
          Appointment Details
        </h3>
        <p className="text-green-800">
          <strong>Date:</strong> {format(new Date(bookedDate), 'EEEE, MMMM d, yyyy')}
        </p>
        <p className="text-green-800">
          <strong>Time:</strong> {bookedTime}
        </p>
      </div>

      <p className="text-sm text-gray-500">
        You should receive a confirmation email shortly with all the details.
      </p>
    </div>
  );
};