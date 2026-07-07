import { useState } from 'react';
import api from '../../api/axios';

function CreerEvenement() {
  const [form, setForm] = useState({
    titre: '',
    description: '',
    date: '',
    lieu: '',
    capacite: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/evenements', form);
      setMessage('Événement créé avec succès !');
      setForm({ titre: '', description: '', date: '', lieu: '', capacite: '' });
    } catch (err) {
      setMessage("Erreur lors de la création de l'événement");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6">Créer un événement</h1>

        {message && <p className="mb-4 text-green-600">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium">Titre</label>
            <input name="titre" value={form.titre} onChange={handleChange} className="w-full border rounded p-2" required />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="w-full border rounded p-2" rows="4" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Date</label>
              <input type="datetime-local" name="date" value={form.date} onChange={handleChange} className="w-full border rounded p-2" required />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Capacité</label>
              <input type="number" name="capacite" value={form.capacite} onChange={handleChange} className="w-full border rounded p-2" required />
            </div>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Lieu</label>
            <input name="lieu" value={form.lieu} onChange={handleChange} className="w-full border rounded p-2" required />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Créer l'événement
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreerEvenement;
