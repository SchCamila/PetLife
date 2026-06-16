import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Servicos from "./pages/Servicos";
import Consulta from "./pages/Consulta";
import Vacinacao from "./pages/Vacinacao";
import BanhoTosa from "./pages/BanhoTosa";
import Emergencia from "./pages/Emergencia";
import Agendamento from "./pages/Agendamento";
import Contato from "./pages/Contato";
import ChatBox from "./components/ChatBox";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/consulta" element={<Consulta />} />
        <Route path="/vacinacao" element={<Vacinacao />} />
        <Route path="/banhotosa" element={<BanhoTosa />} />
        <Route path="/emergencia" element={<Emergencia />} />
        <Route path="/agendamento" element={<Agendamento />} />
        <Route path="/contato" element={<Contato />} />
        
      </Routes>
      
      <ChatBox />
    </BrowserRouter>
  );
}

export default App;
