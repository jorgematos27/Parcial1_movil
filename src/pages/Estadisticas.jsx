import { useState } from "react";
import Menu from "../components/Menu";

// Jorge Matos - 2024-0177

function Estadisticas() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [n3, setN3] = useState("");

  const [resultado, setResultado] = useState(null);

  function calcular() {
    let a = parseInt(n1);
    let b = parseInt(n2);
    let c = parseInt(n3);

    let mayor = Math.max(a, b, c);
    let menor = Math.min(a, b, c);
    let promedio = (a + b + c) / 3;

    setResultado({ mayor, menor, promedio });
  }

  return (
    <div>
      <Menu />

      <h2>Mayor, menor y promedio</h2>

      <input type="number" onChange={(e) => setN1(e.target.value)} />
      <input type="number" onChange={(e) => setN2(e.target.value)} />
      <input type="number" onChange={(e) => setN3(e.target.value)} />

      <br />

      <button onClick={calcular}>Calcular</button>

      {resultado && (
        <div>
          <p>Mayor: {resultado.mayor}</p>
          <p>Menor: {resultado.menor}</p>
          <p>Promedio: {resultado.promedio}</p>
        </div>
      )}
    </div>
  );
}

export default Estadisticas;
