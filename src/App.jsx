import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./componentes/NavBar";

import Home from "./views/Home";
import Empresa from "./views/Empresa";
import Contato from "./views/Contato";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/empresa" element={<Empresa />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
