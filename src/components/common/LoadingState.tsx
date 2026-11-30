import React from 'react';

export const LoadingState: React.FC<{ message?: string }> = ({
  message = 'Memuat halaman EcoCampus...',
}) => {
  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="w-11 h-11 rounded-full border-4 border-eco-soft border-t-eco-forest animate-spin mb-4" />
      <p className="text-sm font-medium text-eco-muted">{message}</p>
    </div>
  );
};
