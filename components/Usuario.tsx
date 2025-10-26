import "./Usuario.css"

interface UsuarioProps {
  usuario: {
    id: number
    nombre: string
    puntaje: number
  }
}

export default function Usuario({ usuario }: UsuarioProps) {
  return (
    <div className="usuario-card">
      <div className="usuario-id">#{usuario.id}</div>
      <div className="usuario-nombre">{usuario.nombre}</div>
      <div className="usuario-puntaje">
        <span className="puntaje-label">Puntaje:</span>
        <span className="puntaje-valor">{usuario.puntaje}</span>
      </div>
    </div>
  )
}
