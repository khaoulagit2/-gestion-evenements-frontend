import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

function TableauDeBord() {
  const [evenements, setEvenements] = useState([]);

  useEffect(() => {
    const fetchEvenements = async () => {
      try {
        const response = await api.get('/mes-evenements');
        setEvenements(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvenements();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold">Mes événements</h1>
          <Link to="/organisateur/creer-evenement" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            + Nouvel événement
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {evenements.map((ev) => (
            <div key={ev.id} className="bg-white p-4 rounded-lg shadow">
              <h2 className="font-semibold text-lg">{ev.titre}</h2>
              <p className="text-gray-500 text-sm">{ev.date}</p>
              <p className="text-gray-500 text-sm">{ev.lieu}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TableauDeBord;