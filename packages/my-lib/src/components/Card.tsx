import React from 'react';

export interface CardProps {
  title?: string;
  children: React.ReactNode;
  shadow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  children,
  shadow = true,
}) => {
  const cardStyles = {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '16px',
    backgroundColor: 'white',
    boxShadow: shadow ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
  };

  const titleStyles = {
    margin: '0 0 12px 0',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
  };

  return (
    <div style={cardStyles}>
      {title && <h3 style={titleStyles}>{title}</h3>}
      {children}
    </div>
  );
};
