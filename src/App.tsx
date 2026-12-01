import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Legal from "./pages/legal";
import Onboarding from "./pages/onboarding";
import "./styles/style.css";
import "./styles/utils.css";
import { ActiveSectionProvider } from "./components/nav";
import SmoothScroll from "./components/smooth-scroll";

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <ActiveSectionProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/onboarding" element={<Onboarding />} />
        </Routes>
      </ActiveSectionProvider>
    </BrowserRouter>
  );
}

export default App;
