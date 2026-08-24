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
}> = ({ size = 32, className = '', color = 'currentColor' }) => {
  return (
    <svg 
      viewBox="0 0 800 800" 
      width={size} 
      height={size} 
      fill={color}
      className={`shrink-0 transition-transform ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        {/* Outer U Container */}
        <path d="M 195 140 L 265 140 L 265 440 C 265 515 315 565 400 565 C 485 565 535 515 535 440 L 535 140 L 605 140 L 605 440 C 605 560 515 635 400 635 C 285 635 195 560 195 440 Z" />

        {/* Top Center Square Dot */}
        <rect x="368" y="72" width="64" height="64" rx="12" />

        {/* Upper Ring (O with top break) */}
        <path d="M 358 100 C 330 106 305 125 288 152 C 260 198 260 272 288 318 C 312 356 352 370 400 370 C 448 370 488 356 512 318 C 540 272 540 198 512 152 C 495 125 470 106 442 100 L 442 168 C 455 174 466 188 474 206 C 486 235 486 275 474 302 C 460 324 435 330 400 330 C 365 330 340 324 326 302 C 314 275 314 235 326 206 C 334 188 345 174 358 168 Z" />

        {/* Lower S Monogram */}
        <path d="M 330 432 C 295 448 275 480 275 522 C 275 578 320 625 400 625 C 475 625 525 580 525 522 C 525 475 490 450 440 432 C 375 408 355 396 355 376 C 355 358 376 345 400 345 C 428 345 450 358 458 380 L 518 360 C 502 320 458 295 400 295 C 335 295 288 335 288 384 C 288 428 322 454 372 472 C 432 494 455 508 455 530 C 455 554 430 568 400 568 C 362 568 338 546 332 522 Z" />
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 32,
  variant = 'white',
  withContainer = false,
  containerClassName = ''
}) => {
  const getColor = () => {
    switch (variant) {
      case 'dark':
        return '#0A1A12';
      case 'emerald':
        return '#059669';
      case 'gradient':
      case 'white':
      default:
        return '#FFFFFF';
    }
  };

  const symbol = <LogoSymbol size={size} className={className} color={getColor()} />;

  if (withContainer) {
    return (
      <div 
        className={`bg-brand-dark rounded-2xl flex items-center justify-center p-2 border border-white/10 shadow-md ${containerClassName}`}
        style={{ width: typeof size === 'number' ? size + 16 : undefined, height: typeof size === 'number' ? size + 16 : undefined }}
      >
        {symbol}
      </div>
    );
  }

  return symbol;
};
