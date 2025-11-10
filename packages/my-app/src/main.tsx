import React from 'react';
import ReactDOM from 'react-dom/client';
import { greet, Greeting } from '@myorg/my-lib';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div style={{ padding: '20px' }}>
      <h1>{greet('Monorepo')}</h1>
      <Greeting />
      <Greeting text='React Component' />
      <Greeting text='Custom Text Prop' />
    </div>
  </React.StrictMode>
);
