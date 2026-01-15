import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Chart from "./pages/chart";
import Home from "./pages/home";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chart" element={<Chart />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
