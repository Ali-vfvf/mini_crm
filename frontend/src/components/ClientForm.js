import { useState } from "react";
import axios from "axios";
import "./ClientForm.css";

function ClientForm({ fetchClients }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name) return;
    await axios.post("http://localhost:5000/clients", form);
    setForm({ name: "", email: "", phone: "", company: "" });
    fetchClients();
  };

  return (
    <div className="form-card">
      <h2>Add Client</h2>

      <div className="form-grid">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
      </div>

      <button className="primary-btn" onClick={handleSubmit}>
        Add Client
      </button>
    </div>
  );
}

export default ClientForm;