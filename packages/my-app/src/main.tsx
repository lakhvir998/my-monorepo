import React from 'react';
import ReactDOM from 'react-dom/client';
import { greet, Button, Card } from '@myorg/my-lib';

const App = () => {
  const handleClick = () => {
    alert('Button clicked from linked library!');
  };

  return (
    <div
      style={{
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
      }}
    >
      <h1>{greet('Linked App')}</h1>

      <div
        style={{
          marginTop: '20px',
          display: 'grid',
          gap: '20px',
          maxWidth: '800px',
        }}
      >
        <Card title='Button Components'>
          <p>These buttons are imported from the linked library:</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <Button onClick={handleClick}>Primary Button</Button>

            <Button
              variant='secondary'
              onClick={() => alert('Secondary clicked!')}
            >
              Secondary Button
            </Button>

            <Button disabled>Disabled Button</Button>
          </div>
        </Card>

        <Card title='Library Development' shadow={true}>
          <p>
            This Card component is also from <code>@myorg/my-lib</code>.
          </p>
          <p>
            Any changes to the library components will be reflected here in
            real-time during development!
          </p>

          <div style={{ marginTop: '15px' }}>
            <Button variant='primary' onClick={() => window.location.reload()}>
              Reload App
            </Button>
          </div>
        </Card>

        <Card title='No Shadow Example' shadow={false}>
          <p>This card has no shadow to demonstrate component props.</p>
        </Card>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
