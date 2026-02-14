import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Tabla from "./pages/Tabla";
import Estadisticas from "./pages/Estadisticas";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/tabla" element={<Tabla />} />
        <Route path="/estadisticas" element={<Estadisticas />} />
      </Routes>
      

    </BrowserRouter>
  );
}

export default App;
