import { useState } from 'react';
import { Carrot, Minus, Plus, RefreshCcw } from 'lucide-react';
import Button from './components/button';
import "./App.css"

const COLORS = [
  "black",
  "#006E90",
  "#F18F01",
  "#ADCAD6",
  "#99C24D",
  "#41BBD9"
]

const MIN = 0
const MAX = 5

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function App() {
  const [color, setColor] = useState("black")
  const [count, setCount] = useState(0);
  const [counts, setCounts] = useState([]);

  const updateCount = (value) => {
    setCount((currentValue) => {
      // TODO: Make it random. Math.rand 0...MAX (5)
      const newValue = clamp(currentValue + value, MIN, MAX)
      setColor(COLORS[newValue])
      return newValue
    })
  }

  return (
    <div className='counter'>
      <div>
        <h1>Counter App <Carrot /></h1>
      </div>
      <p className='count'
        style={{
          color: color,
          fontSize: `${Math.max(count, 1) * 24}px`,
          // transform: `scale(${Math.max(count, 1)})`
        }}>
        {count}
      </p>
      <div className='buttons'>
        <Button bgColor="red" onClick={() => updateCount(-1)}>
          <Minus />
        </Button>
        <Button bgColor="green" onClick={() => updateCount(1)}>
          <Plus />
        </Button>
        <Button onClick={() => {
          setCounts([])
          setColor(COLORS[0])
          return setCount(0);
        }}>
          <RefreshCcw />
        </Button>
      </div>
      <div className='buttons'>
        <Button onClick={() => {
          setCount(0)
          setColor(COLORS[0])
          return setCounts((currentValue) => [...currentValue, count]);
        }}>
          Save
        </Button>
      </div>
      <div>
        <ul>
          {counts.map(savedCount => <li>{savedCount}</li>)}
        </ul>
      </div>
    </div>
  );
}

export default App;
