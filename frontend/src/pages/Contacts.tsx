import { useEffect, useState } from "react";
import axios from "axios";

interface Contact {
  id: number;
  entity_type: string;
  entity_id: number;
  first_name: string;
  last_name: string;
}

export default function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [entityType, setEntityType] = useState("client");
  const [entityId, setEntityId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const token = localStorage.getItem("token");

  const fetchContacts = async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/contacts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setContacts(res.data);
    } catch (err: any) {
      console.error("Erreur fetch contacts:", err.response?.data || err.message);
    }
  };

  const addContact = async () => {
    if (!token) return;
    if (!entityId || !firstName || !lastName) {
      alert("Tous les champs sont requis !");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/contacts`,
        { entity_type: entityType, entity_id: Number(entityId), first_name: firstName, last_name: lastName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEntityId(""); setFirstName(""); setLastName("");
      fetchContacts();
    } catch (err: any) {
      console.error("Erreur ajout contact:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Contacts</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <select value={entityType} onChange={(e) => setEntityType(e.target.value)}>
          <option value="client">Client</option>
          <option value="supplier">Fournisseur</option>
        </select>
        <input placeholder="ID entité" value={entityId} onChange={(e) => setEntityId(e.target.value)} />
        <input placeholder="Prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        <input placeholder="Nom" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        <button onClick={addContact}>Ajouter</button>
      </div>

      <ul>
        {contacts.length === 0 && <li>Aucun contact pour le moment.</li>}
        {contacts.map((c) => (
          <li key={c.id}>
            [{c.entity_type} {c.entity_id}] {c.first_name} {c.last_name}
          </li>
        ))}
      </ul>
    </div>
  );
}
