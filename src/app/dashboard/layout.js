'use client'; // <-- Necesario para poder revisar la memoria del navegador

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardLayout({ children }) {
    const router = useRouter();
    const [autorizado, setAutorizado] = useState(false);

    // EL GUARDIA DE SEGURIDAD
    useEffect(() => {
        // Busca la credencial
        const credencial = localStorage.getItem('usuarioEscolar');

        if (!credencial) {
            // Si no hay credencial, lo patea al login
            router.push('/login');
        } else {
            // Si sí la trae, le da luz verde para ver la página
            setAutorizado(true);
        }
    }, [router]);

    // FUNCIÓN PARA CERRAR SESIÓN
    const manejarCierreSesion = () => {
        localStorage.removeItem('usuarioEscolar'); // Destruye la credencial
        router.push('/login'); // Lo manda a la salida
    };

    // Mientras el guardia revisa, no mostramos nada para que no se cuele la vista
    if (!autorizado) {
        return null;
    }

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Menú Lateral (Sidebar) */}
            <aside className="w-64 bg-blue-900 text-white flex flex-col shadow-xl">
                <div className="p-6 text-center border-b border-blue-800">
                    <h2 className="text-2xl font-bold tracking-wider">TECNOLOGICO UNIVERSITARIO DE CANCUN</h2>
                    <p className="text-sm text-blue-300 mt-1">Control Escolar</p>
                </div>

                <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
                    <Link href="/dashboard" className="p-3 hover:bg-blue-800 rounded-md transition font-medium">
                        🏠 Inicio
                    </Link>
                    <Link href="/dashboard/alumnos" className="p-3 hover:bg-blue-800 rounded-md transition font-medium">
                        👨‍🎓 Alumnos (ABC)
                    </Link>
                    <Link href="/dashboard/academica" className="p-3 hover:bg-blue-800 rounded-md transition font-medium">
                        📚 Gestión Académica
                    </Link>
                    <Link href="/dashboard/calificaciones" className="p-3 hover:bg-blue-800 rounded-md transition font-medium">
                        📝 Calificaciones
                    </Link>
                    <Link href="/dashboard/asistencias" className="p-3 hover:bg-blue-800 rounded-md transition font-medium">
                        📅 Asistencias
                    </Link>
                    <Link href="/dashboard/reportes" className="p-3 hover:bg-blue-800 rounded-md transition font-medium">
                        📊 Reportes y Boletas
                    </Link>
                </nav>

                {/* Botón de salir actualizado */}
                <div className="p-4 border-t border-blue-800">
                    <button
                        onClick={manejarCierreSesion}
                        className="w-full block text-center p-2 bg-red-600 hover:bg-red-700 rounded-md transition font-bold shadow-md"
                    >
                        Cerrar Sesión
                    </button>
                </div>
            </aside>

            {/* Área de Contenido Central */}
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>

        </div>
    );
}