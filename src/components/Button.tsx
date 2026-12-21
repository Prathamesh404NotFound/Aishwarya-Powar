import React from 'react';
import { Link } from 'react-router-dom';

type Variant = 'dark' | 'light' | 'ghost-light' | 'text-light' | 'text-dark';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: Variant;
  className?: string;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'dark',
  className = '',
  style,
}) => {
  const variantClass =
    variant === 'dark'
      ? 'ap-btn-dark'
      : variant === 'light'
      ? 'ap-btn-light'
      : variant === 'ghost-light'
      ? 'ap-btn-ghost-light'
      : variant === 'text-light'
      ? 'ap-btn-text-only is-light'
      : 'ap-btn-text-only is-dark';

  const content = (
    <span className="ap-btn-label-wrap">
      <span className="ap-btn-label-primary">{children}</span>
      <span className="ap-btn-label-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={`ap-btn ${variantClass} ${className}`} style={style}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`ap-btn ${variantClass} ${className}`}
        style={style}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`ap-btn ${variantClass} ${className}`} style={style}>
      {content}
    </button>
  );
};
