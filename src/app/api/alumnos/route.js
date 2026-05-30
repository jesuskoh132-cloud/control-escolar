import { NextResponse } from 'next/server';
import pool from '../../../lib/db';

export async function POST(request) {
    try {
        // 1. Recibimos los datos que vienen del formulario (la ventana emergente)
        const datos = await request.json();
        const { matricula, nombre, carrera } = datos;

        // 2. Le inyectamos los datos a la tabla 'alumnos' de XAMPP
        const [resultado] = await pool.query(
            'INSERT INTO alumnos (matricula, nombre, carrera) VALUES (?, ?, ?)',
            [matricula, nombre, carrera]
        );

        // 3. Avisamos que todo salió perfecto
        return NextResponse.json({
            estatus: 'exito',
            mensaje: '¡Alumno registrado exitosamente en la base de datos!'
        }, { status: 200 });

    } catch (error) {
        console.error("Error al registrar alumno:", error);

        // Si intentas registrar a alguien con una matrícula que ya existe, XAMPP se quejará con este error:
        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({
                estatus: 'error',
                mensaje: 'Esa matrícula ya está registrada en el sistema.'
            }, { status: 400 });
        }

        return NextResponse.json({
            estatus: 'error',
            mensaje: 'Hubo un problema en el servidor'
        }, { status: 500 });
    }
}
// --- FUNCIÓN PARA TRAER TODOS LOS ALUMNOS ---
export async function GET() {
    try {
        // Consultamos todos los alumnos guardados en XAMPP
        const [filas] = await pool.query(
            'SELECT id_alumno as id, matricula, nombre, carrera, estatus FROM alumnos ORDER BY id_alumno DESC'
        );

        // Se los devolvemos a la pantalla
        return NextResponse.json(filas, { status: 200 });

    } catch (error) {
        console.error("Error al obtener alumnos:", error);
        return NextResponse.json({
            estatus: 'error',
            mensaje: 'Hubo un problema al leer la base de datos'
        }, { status: 500 });
    }
}
// --- FUNCIÓN PARA ELIMINAR UN ALUMNO ---
export async function DELETE(request) {
    try {
        // 1. Extraemos el ID del alumno que viene en la URL de la petición
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ estatus: 'error', mensaje: 'Falta el ID del alumno' }, { status: 400 });
        }

        // 2. Ejecutamos el borrado en la base de datos de XAMPP
        await pool.query('DELETE FROM alumnos WHERE id_alumno = ?', [id]);

        // 3. Avisamos que se borró con éxito
        return NextResponse.json({
            estatus: 'exito',
            mensaje: 'Alumno eliminado correctamente de la base de datos.'
        }, { status: 200 });

    } catch (error) {
        console.error("Error al eliminar alumno:", error);
        return NextResponse.json({
            estatus: 'error',
            mensaje: 'Hubo un problema al intentar borrar el registro'
        }, { status: 500 });
    }
}
// --- FUNCIÓN PARA ACTUALIZAR (EDITAR) UN ALUMNO ---
export async function PUT(request) {
    try {
        const datos = await request.json();
        const { id, matricula, nombre, carrera } = datos;

        if (!id) {
            return NextResponse.json({ estatus: 'error', mensaje: 'Falta el ID del alumno' }, { status: 400 });
        }

        // Ejecutamos el Update en la base de datos de XAMPP
        await pool.query(
            'UPDATE alumnos SET matricula = ?, nombre = ?, carrera = ? WHERE id_alumno = ?',
            [matricula, nombre, carrera, id]
        );

        return NextResponse.json({
            estatus: 'exito',
            mensaje: '¡Datos del alumno actualizados correctamente!'
        }, { status: 200 });

    } catch (error) {
        console.error("Error al actualizar alumno:", error);

        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({
                estatus: 'error',
                mensaje: 'Esa matrícula ya está asignada a otro alumno.'
            }, { status: 400 });
        }

        return NextResponse.json({
            estatus: 'error',
            mensaje: 'Hubo un problema al intentar actualizar el registro'
        }, { status: 500 });
    }
}