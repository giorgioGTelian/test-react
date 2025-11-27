import Home from "./pages/Home";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes >
        <Route path="/home" element= {<Home />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
