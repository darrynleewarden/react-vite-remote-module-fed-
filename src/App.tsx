import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyReactComponent from './components/message'
import Button from './components/Button'
interface AppProps {
  config?: {
    authToken?: string;
    apiUrl?: string;
    user?: any;
  }
}
function App({ config }: AppProps) {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite hello + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <MyReactComponent message="This is a message passed as a prop to the React component!" />
      <Button variant="primary" onClick={() => alert('Button clicked!')}>
        Click Me
      </Button>
    </>
  )
}

export default App
