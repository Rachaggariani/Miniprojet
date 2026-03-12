import { useEffect, useState } from "react";
import axios from "axios";

interface Supplier {
  id: number;
  company_name: string;
  email?: string;
  phone?: string;
}

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const token = localStorage.getItem("token");

  const fetchSuppliers = async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/suppliers`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuppliers(res.data);
    } catch (err: any) {
      console.error("Erreur fetch suppliers:", err.response?.data || err.message);
    }
  };

  const addSupplier = async () => {
    if (!token) return;
    if (!company) return alert("Le nom de l'entreprise est requis");

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/suppliers`,
        { company_name: company, email, phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCompany(""); setEmail(""); setPhone("");
      fetchSuppliers();
    } catch (err: any) {
      console.error("Erreur ajout fournisseur:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Fournisseurs</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          placeholder="Nom"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Téléphone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button onClick={addSupplier}>Ajouter</button>
      </div>

      <ul>
        {suppliers.length === 0 && <li>Aucun fournisseur pour le moment.</li>}
        {suppliers.map((s) => (
          <li key={s.id}>
            {s.company_name} - {s.email || "-"} - {s.phone || "-"}
          </li>
        ))}
      </ul>
    </div>
  );
}
