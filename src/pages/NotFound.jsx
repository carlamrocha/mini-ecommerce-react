import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-20">

      <h1 className="text-7xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="text-2xl font-bold mt-4">
        Página não encontrada
      </h2>

      <p className="text-gray-600 mt-3 mb-8">
        A página que você procura não existe.
      </p>

      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
      >
        Voltar para a Home
      </Link>

    </div>
  );
}