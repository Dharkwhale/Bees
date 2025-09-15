import { BrowserRouter, Routes, Route } from "react-router-dom";
import BirthdaySite from "./assets/components/Bees";
import Surprise from "./assets/components/Sup";
import BackgroundMusic from "./assets/components/BackgroundMusic";

function App() {
  return (
    <BrowserRouter>
      {/* Global background music, persistent across pages */}
      <BackgroundMusic />

      <Routes>
        <Route path="/" element={<BirthdaySite />} />
        <Route path="/surprise" element={<Surprise />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
