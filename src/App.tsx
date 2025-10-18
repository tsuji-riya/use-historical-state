import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {useHistoricalState} from "./useHistoricalState.ts";
import {useEffect} from "react";

function App() {
  const [state, setState, undo, canUndo, redo, canRedo] = useHistoricalState<string>("");

  useEffect(() => {
    const controller = new AbortController();
    window.addEventListener("keydown", (event) => {
      if (event.metaKey && event.shiftKey && event.key === "z") {
        redo();
        event.preventDefault();
        return;
      }
      if (event.metaKey && event.key === "z") {
        undo();
        event.preventDefault();
        return;
      }
    }, {signal: controller.signal})

    return () => {
      controller.abort();
    }
  })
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
      <h1>Vite + React</h1>
      <button onClick={undo} disabled={!canUndo}>Undo</button>
      <button onClick={redo} disabled={!canRedo}>Redo</button>
      <input value={state} onChange={e => setState(e.target.value)} />
    </>
  )
}

export default App
