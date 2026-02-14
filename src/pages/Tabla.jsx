import { useState } from "react";
import Menu from "../components/Menu";

// Jorge Matos - 2024-0177

function Tabla() {
  const [numero, setNumero] = useState("");
  const [tabla, setTabla] = useState([]);

  function generarTabla() {
    let resultado = [];

    for (let i = 1; i <= 14; i++) {
      resultado.push(`${numero} x ${i} = ${numero * i}`);
    }

    setTabla(resultado);
  }

  return (
    <div>
      <Menu />

      <h2>Tabla de multiplicar</h2>

      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Ingrese un número"
      />

      <button onClick={generarTabla}>Mostrar tabla</button>

      <ul>
        {tabla.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Tabla;
