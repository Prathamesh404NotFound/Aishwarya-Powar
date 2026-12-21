import React from 'react';

interface CornerFrameProps {
  color?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  padding?: number;
}

export const CornerFrame: React.FC<CornerFrameProps> = ({
  color = '#ffffff',
  size = 16,
  strokeWidth = 2,
  className = '',
  padding = 0,
}) => {
  const style = {
    '--corner-color': color,
    '--corner-size': `${size}px`,
    '--corner-width': `${strokeWidth}px`,
    padding: padding ? `${padding}px` : undefined,
  } as React.CSSProperties;

  return (
    <div className={`ap-corners ${className}`} style={style} aria-hidden="true">
      <div className="ap-corners-row">
        <div className="ap-corner ap-corner-tl" />
        <div className="ap-corner ap-corner-tr" />
      </div>
      <div className="ap-corners-row">
        <div className="ap-corner ap-corner-bl" />
        <div className="ap-corner ap-corner-br" />
      </div>
    </div>
  );
};
