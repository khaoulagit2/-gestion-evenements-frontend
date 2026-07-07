import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';

function PageEvenement() {
  const { id } = useParams();
  const [evenement, setEvenement] = useState(null);

  useEffect(() => {
    const fetchEvenement = async () => {
      try {
        const response = await api.get(`/evenements/${id}`);
        setEvenement(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvenement();
  }, [id]);

  if (!evenement) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow-md">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{evenement.titre}</h1>
        <p className="text-gray-500 mb-4">{evenement.date} — {evenement.lieu}</p>
        <p className="mb-6">{evenement.description}</p>

        <Link
          to={`/evenements/${id}/inscription`}
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          S'inscrire
        </Link>
      </div>
    </div>
  );
}

export default PageEvenement;