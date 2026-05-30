'use client';

import { useState, useEffect } from 'react';

export default function AcademicaPage() {
    const [asignaturas, setAsignaturas] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);

    const [materiaEditando, setMateriaEditando] = useState(null);
    const [nuevoCodigo, setNuevoCodigo] = useState('');
    const [nuevoNombre, setNuevoNombre] = useState('');
    const [nuevosCreditos, setNuevosCreditos] = useState('');

    // Función para leer XAMPP (pronto crearemos esta API)
    const cargarAsignaturas = async () => {
        try {
            const respuesta = await fetch('/api/asignaturas');
            if (respuesta.ok) {
                const datos = await respuesta.json();
                setAsignaturas(datos);
            }
        } catch (error) {
            console.error("Error al cargar asignaturas:", error);
        }
    };

    useEffect(() => {
        cargarAsignaturas();
    }, []);

    const abrirModalEditar = (materia) => {
        setMateriaEditando(materia.id_asignatura);
        setNuevoCodigo(materia.codigo);
        setNuevoNombre(materia.nombre);
        setNuevosCreditos(materia.creditos);
        setMostrarModal(true);
    };

    const abrirModalNuevo = () => {
        setMateriaEditando(null);
        setNuevoCodigo('');
        setNuevoNombre('');
        setNuevosCreditos('');
        setMostrarModal(true);
    };

    // Función para guardar o actualizar
    const manejarRegistro = async (e) => {
        e.preventDefault();

        const metodo = materiaEditando ? 'PUT' : 'POST';
        const cuerpoDatos = materiaEditando
            ? { id: materiaEditando, codigo: nuevoCodigo, nombre: nuevoNombre, creditos: nuevosCreditos }
            : { codigo: nuevoCodigo, nombre: nuevoNombre, creditos: nuevosCreditos };

        try {
            const respuesta = await fetch('/api/asignaturas', {
                method: metodo,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cuerpoDatos),
            });

            const resultado = await respuesta.json();

            if (respuesta.ok) {
                alert(resultado.mensaje);
                setMostrarModal(false);
                cargarAsignaturas();
            } else {
                alert(`Error: ${resultado.mensaje}`);
            }
        } catch (error) {
            alert("La interfaz está lista, pero falta crear la API (el cable) para conectar con XAMPP.");
        }
    };

    const manejarEliminar = async (id) => {
        const confirmar = confirm("¿Estás seguro de que deseas eliminar esta materia?");
        if (confirmar) {
            try {
                const respuesta = await fetch(`/api/asignaturas?id=${id}`, { method: 'DELETE' });
                const resultado = await respuesta.json();
                if (respuesta.ok) {
                    alert(resultado.mensaje);
                    cargarAsignaturas();
                } else {
                    alert(`Error: ${resultado.mensaje}`);
                }
            } catch (error) {
                alert("Falta crear la API (el cable) para eliminar.");
            }
        }
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Gestión Académica</h1>
                    <p className="text-gray-500 text-sm mt-1">Administra el catálogo de materias y asignaturas de la institución.</p>
                </div>

                <button
                    onClick={abrirModalNuevo}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-5 rounded-lg shadow-md transition flex items-center gap-2"
                >
                    ➕ Registrar Materia
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b border-gray-200 text-gray-700 font-bold text-sm">
                            <th className="p-4">Código</th>
                            <th className="p-4">Nombre de la Asignatura</th>
                            <th className="p-4 text-center">Créditos</th>
                            <th className="p-4 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-sm text-gray-600">
                        {asignaturas.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="p-8 text-center text-gray-400 italic">
                                    No hay materias registradas. ¡Agrega la primera!
                                </td>
                            </tr>
                        ) : (
                            asignaturas.map((materia) => (
                                <tr key={materia.id_asignatura} className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-semibold text-gray-800">{materia.codigo}</td>
                                    <td className="p-4 font-medium text-gray-900">{materia.nombre}</td>
                                    <td className="p-4 text-center">
                                        <span className="px-3 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-800">
                                            {materia.creditos}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center flex items-center justify-center gap-3">
                                        <button onClick={() => abrirModalEditar(materia)} className="text-blue-600 hover:text-blue-800 font-semibold transition">
                                            ✏️ Editar
                                        </button>
                                        <button onClick={() => manejarEliminar(materia.id_asignatura)} className="text-red-500 hover:text-red-700 font-semibold transition">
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
                        <h2 className="text-2xl font-bold text-green-900 mb-6 border-b pb-2">
                            {materiaEditando ? 'Editar Materia' : 'Nueva Materia'}
                        </h2>

                        <form onSubmit={manejarRegistro} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Código de Asignatura</label>
                                <input type="text" required value={nuevoCodigo} onChange={(e) => setNuevoCodigo(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" placeholder="Ej. MAT-101" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Nombre de la Materia</label>
                                <input type="text" required value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" placeholder="Ej. Matemáticas Discretas" />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Créditos</label>
                                <input type="number" required min="1" value={nuevosCreditos} onChange={(e) => setNuevosCreditos(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" placeholder="Ej. 8" />
                            </div>
                            <div className="flex gap-4 mt-6">
                                <button type="button" onClick={() => setMostrarModal(false)} className="flex-1 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition">Cancelar</button>
                                <button type="submit" className="flex-1 bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition shadow-md">
                                    {materiaEditando ? 'Guardar Cambios' : 'Guardar Materia'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}