import "@fortawesome/fontawesome-free/css/all.min.css";
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import { Home } from "./Components/Home.jsx";
import Singup from "./Components/Singup.jsx";
import Login from "./Components/Login.jsx";
import NotFound from "./Components/NotFound.jsx";
import "animate.css";
import APIstor from "./Components/APIstor.jsx";
import UseEFF from "./Components/UseEFF.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/singup" element={<Singup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/api" element={<APIstor />} />
        <Route path="/use" element={<UseEFF />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
