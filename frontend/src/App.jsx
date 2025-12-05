import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Promt from "./components/Prompt";

function App() {
  return (
    <>
      <Routes>
        <Route path="/prompt" element={<Promt />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> {/* ✅ Lowercase path */}
      </Routes>
    </>
  );
}

export default App;