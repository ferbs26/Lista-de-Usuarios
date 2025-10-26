import Usuario from "./Usuario"
import "./Grilla.css"

const usuarios = [
  { id: 1, nombre: "José", puntaje: 10 },
  { id: 2, nombre: "María", puntaje: 20 },
  { id: 3, nombre: "Juan", puntaje: 30 },
  { id: 4, nombre: "Lucía", puntaje: 15 },
  { id: 5, nombre: "Carlos", puntaje: 25 },
  { id: 6, nombre: "Ana", puntaje: 5 },
  { id: 7, nombre: "Pedro", puntaje: 35 },
  { id: 8, nombre: "Laura", puntaje: 12 },
  { id: 9, nombre: "Andrés", puntaje: 18 },
  { id: 10, nombre: "Camila", puntaje: 40 },
  { id: 11, nombre: "Felipe", puntaje: 8 },
  { id: 12, nombre: "Valentina", puntaje: 22 },
  { id: 13, nombre: "Marco", puntaje: 28 },
  { id: 14, nombre: "Isabela", puntaje: 16 },
  { id: 15, nombre: "Diego", puntaje: 32 },
  { id: 16, nombre: "Daniela", puntaje: 9 },
]

export default function Grilla() {
  return (
    <div className="grilla">
      {usuarios.map((usuario) => (
        <Usuario key={usuario.id} usuario={usuario} />
      ))}
    </div>
  )
}
