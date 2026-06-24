import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TranslatorPage from "./pages/TranslatorPage";
import RandomStringPage from "./pages/RandomStringPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/translator"
          element={<TranslatorPage />}
        />

        <Route
          path="/random-string"
          element={<RandomStringPage />}
        />
      </Routes>
    </>
  );
}

export default App;