import React from 'react';
import { CopyButton } from '../ui/CopyButton';
import type { BookingLink } from '../../types';

interface GenerateLinkSectionProps {
  bookingLinks: BookingLink[];
  onGenerateLink: () => void;
  isLoading: boolean;
}

export const GenerateLinkSection: React.FC<GenerateLinkSectionProps> = ({
  bookingLinks,
  onGenerateLink,
  isLoading
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Booking Link</h3>
      
      <button
        onClick={onGenerateLink}
        disabled={isLoading}
        className="w-full md:w-auto px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isLoading ? 'Generating...' : 'Generate Booking Link'}
      </button>

      {bookingLinks.length > 0 && (
        <div className="mt-6 space-y-4">
          <h4 className="text-sm font-medium text-gray-700">Your Booking Links:</h4>
          {bookingLinks.map((link) => (
            <div
              key={link.id}
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100"
            >
              <input
                type="text"
                value={link.url}
                readOnly
                className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md text-sm text-gray-600 focus:outline-none"
              />
              <CopyButton text={link.url} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};