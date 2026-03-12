import { useState } from "react";
import axios from "axios";

export default function AddClient({ onClientAdded }: { onClientAdded: () => void }) {
  const [company_name, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const addClient = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await axios.post(
        "http://localhost:3001/api/clients",
        { company_name, email, phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCompanyName("");
      setEmail("");
      setPhone("");
      onClientAdded();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Nom de l'entreprise"
        value={company_name}
        onChange={(e) => setCompanyName(e.target.value)}
        style={{ marginRight: 5 }}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginRight: 5 }}
      />
      <input
        type="text"
        placeholder="Téléphone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ marginRight: 5 }}
      />
      <button onClick={addClient}>Ajouter</button>
    </div>
  );
}
