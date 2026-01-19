import './App.css'
import { useCounter } from './hooks/useCounter'

const TwitterFjordLogo = "https://pbs.twimg.com/profile_images/1910184046501761024/nVHqND5E.png"
const ColorFjordLogo = "https://bootcamp.fjord.jp/assets/pjord-face-aa4bc4d1d65daeea2ff3d6b159250abf36b904166353752ac457950e3b1381d3.svg"

function App() {
  const { count, calculate, operation, reset, toggleAddition } = useCounter();

  return (
    <>
      <div>
        <a href="https://bootcamp.fjord.jp/practices" target="_blank">
          <img src={TwitterFjordLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://bootcamp.fjord.jp/" target="_blank">
          <img src={ColorFjordLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Fjord Hooks</h1>
      <div className="card">
        <p style={{ fontSize: 24 }}>
          Current count is {count}
        </p>
        <button onClick={() => calculate()}>
          {operation} 1
        </button>
        <button onClick={() => toggleAddition()}>
          Reverse operation
        </button>
        <button onClick={() => reset()}>
          Reset
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Fjord logos to learn more
      </p>
    </>
  )
}

export default App
