import React, { useEffect, useState } from 'react';

interface NumberTickerProps {
  value: number;
  currency: 'HKD' | 'USD';
  privacyMode: boolean;
}

const NumberTicker: React.FC<NumberTickerProps> = ({ value, currency, privacyMode }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    const end = value;
    const duration = 1500; // Slightly longer for smoother effect
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quartic
      const ease = 1 - Math.pow(1 - progress, 4);
      
      const current = start + (end - start) * ease;
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  if (privacyMode) {
    return <span className="text-4xl font-bold tracking-tight text-white">••••••••</span>;
  }

  // Format logic: handle negative sign placement correctly (e.g. -$1,234 instead of $-1,234)
  const roundedValue = Math.round(displayValue);
  const isNegative = roundedValue < 0;
  const absValue = Math.abs(roundedValue);
  const symbol = currency === 'HKD' ? '$' : 'US$';
  
  // Choose color based on value (optional, keeping it white/default as per main design, 
  // but negative total net worth usually implies debt which might want attention, 
  // keeping it neutral white for the main dashboard header looks cleaner though)
  
  return (
    <span className="text-[40px] font-bold tracking-tight font-sans text-white">
      {isNegative ? '-' : ''}{symbol}{absValue.toLocaleString()}
    </span>
  );
};

export default NumberTicker;