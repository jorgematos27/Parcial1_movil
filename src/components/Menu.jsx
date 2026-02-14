import { Link } from "react-router-dom";

function Menu() {
  return (
    <nav style={{ marginBottom: 20 }}>
      <Link to="/">Inicio</Link> |{" "}
      <Link to="/tabla">Tabla</Link> |{" "}
      <Link to="/estadisticas">Estadísticas</Link>
    </nav>
  );
}

export default Menu;
