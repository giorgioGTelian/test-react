import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes >
        <Route element={<Home />} >
        <Route path="/" element= {<Home />} />
        <Route path="*" element= {<NotFound />} />
      </Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
