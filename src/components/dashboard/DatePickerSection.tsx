import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

interface DatePickerSectionProps {
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
}

export const DatePickerSection: React.FC<DatePickerSectionProps> = ({
  selectedDate,
  onDateChange,
}) => {
  const today = new Date();

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Select a Date
      </h2>
      <div className="flex justify-center">
        <Calendar
          onChange={(value) => {
            console.log("value ---------------", value);
            if (value instanceof Date) {
              onDateChange(value);
            }
          }}
          value={selectedDate}
          minDate={today}
          className="border-none shadow-none"
          tileClassName={({ date }) => {
            if (
              selectedDate &&
              date.toDateString() === selectedDate.toDateString()
            ) {
              return "bg-indigo-600 text-white hover:bg-indigo-700";
            }
            return "hover:bg-gray-100";
          }}
        />
      </div>
    </div>
  );
};
