import React from 'react';

interface GreetingProps {
  text?: string;
}

export const Greeting: React.FC<GreetingProps> = ({ text = 'World' }) => {
  return (
    <div style={{ padding: '16px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>Hello {text}!</h1>
    </div>
  );
};