import { useState } from 'react';
import { Minus, Plus, RefreshCcw } from 'lucide-react';
import Button from './components/button';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div>
        <h1>Counter App</h1>
      </div>
      <p style={{ lineHeight: 1, fontSize: '10rem', display: 'flex' }}>
        {count}
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Button onClick={() => setCount((value) => value - 1)}>
          <Minus />
        </Button>
        <Button onClick={() => setCount((value) => value + 1)}>
          <Plus />
        </Button>
        <Button onClick={() => setCount(0)}>
          <RefreshCcw />
        </Button>
      </div>
    </div>
  );
}

export default App;
