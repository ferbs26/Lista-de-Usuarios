import Grilla from "./Grilla"
import "./App.css"

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Lista de Usuarios</h1>
      </header>
      <main>
        <Grilla />
      </main>
    </div>
  )
}
