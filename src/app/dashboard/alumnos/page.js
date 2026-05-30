'use client';

import { useState, useEffect } from 'react';

export default function AlumnosPage() {
    const [alumnos, setAlumnos] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);

    // --- NUEVA MEMORIA: Para saber si estamos editando ---
    const [alumnoEditando, setAlumnoEditando] = useState(null);

    const [nuevaMatricula, setNuevaMatricula] = useState('');
    const [nuevoNombre, setNuevoNombre] = useState('');
    const [nuevaCarrera, setNuevaCarrera] = useState('');

    const cargarAlumnos = async () => {
        try {
            const respuesta = await fetch('/api/alumnos');
            if (respuesta.ok) {
                const datos = await respuesta.json();
                setAlumnos(datos);
            }
        } catch (error) {
            console.error("Error al cargar alumnos:", error);
        }
    };

    useEffect(() => {
        cargarAlumnos();
    }, []);

    // --- FUNCIÓN PARA ABRIR EL MODAL EN "MODO EDICIÓN" ---
    const abrirModalEditar = (alumno) => {
        setAlumnoEditando(alumno.id); // Le decimos al sistema: "Estamos editando a este ID"
        setNuevaMatricula(alumno.matricula); // Rellenamos las cajas con sus datos
        setNuevoNombre(alumno.nombre);
        setNuevaCarrera(alumno.carrera);
        setMostrarModal(true); // Abrimos la ventana
    };

    // --- FUNCIÓN PARA ABRIR EL MODAL EN "MODO NUEVO" ---
    const abrirModalNuevo = () => {
        setAlumnoEditando(null); // Limpiamos la memoria de edición
        setNuevaMatricula('');
        setNuevoNombre('');
        setNuevaCarrera('');
        setMostrarModal(true);
    };

    // --- FUNCIÓN INTELIGENTE: Guarda o Actualiza dependiendo del modo ---
    const manejarRegistro = async (e) => {
        e.preventDefault();

        // Si alumnoEditando tiene un ID, usamos PUT. Si no, usamos POST.
        const metodo = alumnoEditando ? 'PUT' : 'POST';
        const cuerpoDatos = alumnoEditando
            ? { id: alumnoEditando, matricula: nuevaMatricula, nombre: nuevoNombre, carrera: nuevaCarrera }
            : { matricula: nuevaMatricula, nombre: nuevoNombre, carrera: nuevaCarrera };

        try {
            const respuesta = await fetch('/api/alumnos', {
                method: metodo,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cuerpoDatos),
            });

            const resultado = await respuesta.json();

            if (respuesta.ok) {
                alert(resultado.mensaje);
                setMostrarModal(false);
                cargarAlumnos(); // Actualizamos la tabla
            } else {
                alert(`Error: ${resultado.mensaje}`);
            }
        } catch (error) {
            alert("Hubo un error al conectar con el servidor.");
        }
    };

    const manejarEliminar = async (id) => {
        const confirmar = confirm("¿Estás seguro de que deseas eliminar a este alumno?");
        if (confirmar) {
            try {
                const respuesta = await fetch(`/api/alumnos?id=${id}`, { method: 'DELETE' });
                const resultado = await respuesta.json();
                if (respuesta.ok) {
                    alert(resultado.mensaje);
                    cargarAlumnos();
                } else {
                    alert(`Error: ${resultado.mensaje}`);
                }
            } catch (error) {
                alert("Error al intentar conectar con el servidor.");
            }
        }
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Control de Alumnos</h1>
                    <p className="text-gray-500 text-sm mt-1">Administra las altas, bajas y modificaciones de los estudiantes.</p>
                </div>

                {/* Cambiamos el onClick para que abra en modo "Nuevo" */}
                <button
                    onClick={abrirModalNuevo}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-lg shadow-md transition flex items-center gap-2"
                >
                    ➕ Registrar Nuevo Alumno
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b border-gray-200 text-gray-700 font-bold text-sm">
                            <th className="p-4">Matrícula</th>
                            <th className="p-4">Nombre Completo</th>
                            <th className="p-4">Carrera / Programa</th>
                            <th className="p-4">Estatus</th>
                            <th className="p-4 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-sm text-gray-600">
                        {alumnos.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-gray-400 italic">
                                    No hay alumnos registrados.
                                </td>
                            </tr>
                        ) : (
                            alumnos.map((alumno) => (
                                <tr key={alumno.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-semibold text-gray-800">{alumno.matricula}</td>
                                    <td className="p-4 font-medium text-gray-900">{alumno.nombre}</td>
                                    <td className="p-4">{alumno.carrera}</td>
                                    <td className="p-4">
                                        <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-green-100 text-green-800">
                                            {alumno.estatus}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center flex items-center justify-center gap-3">

                                        {/* --- BOTÓN DE EDITAR CONECTADO --- */}
                                        <button
                                            onClick={() => abrirModalEditar(alumno)}
                                            className="text-blue-600 hover:text-blue-800 font-semibold transition"
                                        >
                                            ✏️ Editar
                                        </button>

                                        <button onClick={() => manejarEliminar(alumno.id)} className="text-red-500 hover:text-red-700 font-semibold transition">
                                            🗑️ Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {mostrarModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">

                        {/* El título cambia dinámicamente */}
                        <h2 className="text-2xl font-bold text-blue-900 mb-6 border-b pb-2">
                            {alumnoEditando ? 'Editar Alumno' : 'Nuevo Registro'}
                        </h2>

                        <form onSubmit={manejarRegistro} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Matrícula</label>
                                <input type="text" required value={nuevaMatricula} onChange={(e) => setNuevaMatricula(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
                                <input type="text" required value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Carrera / Programa</label>
                                <input type="text" required value={nuevaCarrera} onChange={(e) => setNuevaCarrera(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" />
                            </div>
                            <div className="flex gap-4 mt-6">
                                <button type="button" onClick={() => setMostrarModal(false)} className="flex-1 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition">Cancelar</button>
                                <button type="submit" className="flex-1 bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition shadow-md">
                                    {/* El botón también cambia */}
                                    {alumnoEditando ? 'Guardar Cambios' : 'Guardar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}