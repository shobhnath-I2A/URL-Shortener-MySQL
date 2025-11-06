import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import CreateShort from "./components/CreateShort";
import RedirectHandler from "./components/RedirectHandler";

function App() {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
      {/* <Route path="/" element={<CreateShort />} /> */}
      <Route path="/:code" element={<RedirectHandler />} />
    </Routes>
  );
}

export default App;
