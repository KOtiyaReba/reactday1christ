import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Login from "./components/Login";
import Reg from "./components/Reg";
import TableData from "./components/TableData";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DataCard from "./components/DataCard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/r" element={<Reg />} />
          <Route path="/t" element={<TableData />} />
          <Route path="/c" element={<DataCard />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
