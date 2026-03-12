import { useEffect, useState } from "react";
import axios from "axios";
import AddClient from "./AddClient";

interface Client {
  id: number;
  company_name: string;
  email?: string;
  phone?: string;
}

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);

  // Fonction pour récupérer les clients depuis l'API
  const fetchClients = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("Token JWT manquant, vous devez vous connecter !");
      return;
    }

    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/clients`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClients(res.data);
    } catch (err: any) {
      console.error("Erreur lors du fetch des clients :", err.response?.data || err.message);
    }
  };

  // Charger les clients au montage du composant
  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Liste des clients</h2>

      {/* Composant pour ajouter un client */}
      <AddClient onClientAdded={fetchClients} />

      {/* Liste des clients */}
      <ul>
        {clients.map((c) => (
          <li key={c.id}>
            {c.company_name} - {c.email || "Pas d'email"} - {c.phone || "Pas de téléphone"}
          </li>
        ))}
      </ul>

      {clients.length === 0 && <p>Aucun client pour le moment.</p>}
    </div>
  );
}
