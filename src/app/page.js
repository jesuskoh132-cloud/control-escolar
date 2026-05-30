import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Control Escolar
        </h1>
        <p className="text-gray-600 mb-8">
          Bienvenido al sistema de gestión académica
        </p>
        { }
        <Link
          href="/login" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Iniciar Sesión
        </Link>

      </div>
    </main>
  );
}
