'use client'; // <-- Súper importante: le dice a Next.js que esta pantalla es interactiva

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
    const router = useRouter(); // <-- 2. Activar el enrutador aquí
    // Creamos "cajas de memoria" (estados) para guardar lo que escribas en la pantalla
    const [matricula, setMatricula] = useState('');
    const [password, setPassword] = useState('');
    const [rol, setRol] = useState('admin');
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);

    // Esta función se ejecuta cuando le das clic al botón de "Entrar al Sistema"
    const manejarLogin = async (e) => {
        e.preventDefault(); // Evita que la página parpadee o se recargue
        setCargando(true);
        setMensaje('');

        try {
            // Mandamos los datos a la API que acabas de crear
            const respuesta = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ matricula, password, rol }),
            });

            const resultado = await respuesta.json();

            if (respuesta.ok) {
                setMensaje(`¡Éxito! ${resultado.mensaje}: ${resultado.usuario.nombre}`);
                // <-- LÍNEA NUEVA: Guardamos la credencial en el navegador
                localStorage.setItem('usuarioEscolar', JSON.stringify(resultado.usuario));

                // <-- ESTA ES LA PIEZA QUE FALTA: El teletransporte al Panel Principal
                setTimeout(() => {
                    router.push('/dashboard');
                }, 1200);
            } else {
                setMensaje(`Error: ${resultado.mensaje}`);
            }
        } catch (error) {
            setMensaje('Hubo un error al intentar conectar con el servidor.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">

                <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
                    Iniciar Sesión
                </h2>

                {/* Aquí conectamos el formulario con la función manejarLogin */}
                <form onSubmit={manejarLogin} className="flex flex-col gap-4">

                    {/* Mensaje de aviso (si sale bien o mal) */}
                    {mensaje && (
                        <div className={`p-3 rounded-md text-sm text-center font-medium ${mensaje.includes('¡Éxito!') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                            {mensaje}
                        </div>
                    )}

                    {/* Campo de Matrícula */}
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            Usuario o Matrícula
                        </label>
                        <input
                            type="text"
                            required
                            value={matricula}
                            onChange={(e) => setMatricula(e.target.value)}
                            placeholder="Ej. MAT-1234"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-black"
                        />
                    </div>

                    {/* Campo de Contraseña */}
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-black"
                        />
                    </div>

                    {/* Selector de Rol */}
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                            Tipo de Usuario
                        </label>
                        <select
                            value={rol}
                            onChange={(e) => setRol(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-black"
                        >
                            <option value="admin">Administrador</option>
                            <option value="control">Control Escolar</option>
                            <option value="profesor">Profesor</option>
                            <option value="alumno">Alumno</option>
                        </select>
                    </div>

                    {/* Botón de Entrar (Ahora es type="submit") */}
                    <button
                        type="submit"
                        disabled={cargando}
                        className="mt-4 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition disabled:bg-blue-400"
                    >
                        {cargando ? 'Verificando...' : 'Entrar al Sistema'}
                    </button>
                </form>

            </div>
        </main>
    );
}