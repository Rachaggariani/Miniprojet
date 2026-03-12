import { useState } from "react";
import axios from "axios";

export default function Documents() {
  const [file, setFile] = useState<File | null>(null);
  const [entityType, setEntityType] = useState("client");
  const [entityId, setEntityId] = useState("");

  const uploadFile = async () => {
    if (!file) return;
    const token = localStorage.getItem("token");
    if (!token) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("entity_type", entityType);
    formData.append("entity_id", entityId);

    try {
      await axios.post("http://localhost:3001/api/documents", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      setEntityId("");
      alert("Fichier uploadé avec succès");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Documents</h2>
      <div>
        <select value={entityType} onChange={e => setEntityType(e.target.value)}>
          <option value="client">Client</option>
          <option value="supplier">Fournisseur</option>
        </select>
        <input placeholder="ID entité" value={entityId} onChange={e => setEntityId(e.target.value)} />
        <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} />
        <button onClick={uploadFile}>Upload</button>
      </div>
    </div>
  );
}
