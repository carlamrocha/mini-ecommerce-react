import { Link, Outlet } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';

export default function Layout() {
  const { quantidadeTotal } = useCarrinho();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-slate-900 text-white p-5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">

          <Link to="/" className="text-2xl font-bold">
            Tech Store
          </Link>

          <nav className="flex flex-wrap items-center gap-5">

            <Link to="/" className="hover:text-blue-400">
              Home
            </Link>

            <Link to="/carrinho" className="hover:text-blue-400">
              Carrinho
              <span className="bg-blue-600 text-white rounded-full px-2 py-1 ml-2">
                {quantidadeTotal}
              </span>
            </Link>

            <Link to="/cadastro" className="hover:text-blue-400">
              Novo produto
            </Link>

          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}