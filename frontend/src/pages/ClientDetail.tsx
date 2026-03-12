import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

interface Client {
  id: number;
  company_name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
}

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchClient = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Vous devez vous connecter !");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClient(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erreur lors du chargement du client");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClient();
  }, [id]);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!client) return <div>Aucun client trouvé</div>;

  return (
    <div style={{ padding: 40 }}>
      <h2>Détails du client</h2>
      <p><strong>Nom :</strong> {client.company_name}</p>
      <p><strong>Email :</strong> {client.email || "-"}</p>
      <p><strong>Téléphone :</strong> {client.phone || "-"}</p>
      <p><strong>Adresse :</strong> {client.address || "-"}</p>
      <p><strong>Ville :</strong> {client.city || "-"}</p>
      <p><strong>Pays :</strong> {client.country || "-"}</p>
    </div>
  );
}
