import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import Clients from "./Clients";
import ClientDetail from "./ClientDetail";
import Suppliers from "./Suppliers";
import Contacts from "./Contacts";
import Documents from "./Documents";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id" element={<ClientDetail />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/documents" element={<Documents />} />
      </Routes>
    </BrowserRouter>
  );
}
