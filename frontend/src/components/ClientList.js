import axios from "axios";
import "./ClientList.css";

function ClientList({ clients, fetchClients }) {

  const deleteClient = async (id) => {
    await axios.delete(`http://localhost:5000/clients/${id}`);
    fetchClients();
  };

  const toggleStatus = async (client) => {
    await axios.put(`http://localhost:5000/clients/${client._id}`, {
      status: client.status === "Active" ? "Inactive" : "Active"
    });
    fetchClients();
  };

  return (
    <div className="client-list">
      <h2>Clients</h2>

      {clients.length === 0 && <p>No clients found.</p>}

      {clients.map(client => (
        <div key={client._id} className="client-card">
          <div>
            <h3>{client.name}</h3>
            <p>{client.company}</p>
            <span className={`status ${client.status}`}>
              {client.status}
            </span>
          </div>

          <div className="actions">
            <button onClick={() => toggleStatus(client)}>Toggle</button>
            <button className="danger" onClick={() => deleteClient(client._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ClientList;