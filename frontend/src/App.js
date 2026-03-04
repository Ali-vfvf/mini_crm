import { useState, useEffect } from "react";
import axios from "axios";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import "./App.css";

function App() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");

  const fetchClients = async () => {
    const res = await axios.get(
      `http://localhost:5000/clients`
    );
    setClients(res.data);
  };

  useEffect(() => {
    fetchClients();
  }, [search]);

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Mini CRM</h1>

        <input
          className="search-input"
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <ClientForm fetchClients={fetchClients} />
        <ClientList clients={clients} fetchClients={fetchClients} />
      </div>
    </div>
  );
}

export default App;