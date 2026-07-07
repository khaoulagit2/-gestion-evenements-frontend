import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';

function Inscription() {
  const { id } = useParams();
  const [form, setForm] = useState({ nom: '', email: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/evenements/${id}/inscription`, form);
      setMessage('Inscription réussie ! Vérifiez votre email pour votre QR code.');
    } catch (err) {
      setMessage("Erreur lors de l'inscription");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-xl font-bold mb-6 text-center">S'inscrire à l'événement</h1>

        {message && <p className="mb-4 text-sm text-green-600">{message}</p>}

        <label className="block mb-1 text-sm font-medium">Nom complet</label>
        <input name="nom" value={form.nom} onChange={handleChange} className="w-full border rounded p-2 mb-4" required />

        <label className="block mb-1 text-sm font-medium">Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border rounded p-2 mb-6" required />

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Confirmer l'inscription
        </button>
      </form>
    </div>
  );
}

export default Inscription;