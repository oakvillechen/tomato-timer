import React from 'react';

const DateDisplay: React.FC = () => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { month: '2-digit', day: '2-digit', year: 'numeric' };
  const date = today.toLocaleDateString('en-US', options).replace(/\//g, '-');
  const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="text-center my-4">
      <span className="lead">{date} : {dayOfWeek}</span>
    </div>
  );
};

export default DateDisplay;
