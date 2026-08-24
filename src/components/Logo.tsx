import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
  variant?: 'white' | 'dark' | 'emerald' | 'gradient';
  withContainer?: boolean;
  containerClassName?: string;
}

export const LogoSymbol: React.FC<{
  size?: number | string;
  className?: string;
  color?: string;
}> = ({ size = 32, className = '' }) => {
  const pixelSize = typeof size === 'number' ? `${size}px` : size;

  return (
    <img
      src="/uchetech-logo.png"
      alt="Uchetech Studios"
      className={`shrink-0 object-contain rounded-lg transition-transform ${className}`}
      style={{ width: pixelSize, height: pixelSize }}
      loading="eager"
    />
  );
};

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 32,
  withContainer = false,
  containerClassName = ''
}) => {
  const symbol = <LogoSymbol size={size} className={className} />;

  if (withContainer) {
    return (
      <div 
        className={`bg-brand-dark rounded-2xl flex items-center justify-center p-1.5 border border-white/10 shadow-md ${containerClassName}`}
      >
        {symbol}
      </div>
    );
  }

  return symbol;
};
