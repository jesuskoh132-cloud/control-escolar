import { NextResponse } from 'next/server';
import pool from '../../../lib/db';

// 1. LEER ASIGNATURAS (GET)
export async function GET() {
    try {
        const [filas] = await pool.query('SELECT * FROM asignaturas ORDER BY id_asignatura DESC');
        return NextResponse.json(filas, { status: 200 });
    } catch (error) {
        console.error("Error al leer asignaturas:", error);
        return NextResponse.json({ estatus: 'error', mensaje: 'Error al leer la base de datos' }, { status: 500 });
    }
}

// 2. CREAR MATERIA (POST)
export async function POST(request) {
    try {
        const datos = await request.json();
        const { codigo, nombre, creditos } = datos;

        await pool.query(
            'INSERT INTO asignaturas (codigo, nombre, creditos) VALUES (?, ?, ?)',
            [codigo, nombre, creditos]
        );

        return NextResponse.json({ estatus: 'exito', mensaje: '¡Materia registrada exitosamente!' }, { status: 200 });
    } catch (error) {
        console.error("Error al crear asignatura:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({ estatus: 'error', mensaje: 'Ese código de materia ya existe.' }, { status: 400 });
        }
        return NextResponse.json({ estatus: 'error', mensaje: 'Error en el servidor' }, { status: 500 });
    }
}

// 3. ACTUALIZAR MATERIA (PUT)
export async function PUT(request) {
    try {
        const datos = await request.json();
        const { id, codigo, nombre, creditos } = datos;

        await pool.query(
            'UPDATE asignaturas SET codigo = ?, nombre = ?, creditos = ? WHERE id_asignatura = ?',
            [codigo, nombre, creditos, id]
        );

        return NextResponse.json({ estatus: 'exito', mensaje: '¡Materia actualizada correctamente!' }, { status: 200 });
    } catch (error) {
        console.error("Error al actualizar asignatura:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({ estatus: 'error', mensaje: 'Ese código ya está asignado a otra materia.' }, { status: 400 });
        }
        return NextResponse.json({ estatus: 'error', mensaje: 'Error en el servidor' }, { status: 500 });
    }
}

// 4. ELIMINAR MATERIA (DELETE)
export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ estatus: 'error', mensaje: 'Falta el ID' }, { status: 400 });
        }

        await pool.query('DELETE FROM asignaturas WHERE id_asignatura = ?', [id]);
        return NextResponse.json({ estatus: 'exito', mensaje: 'Materia eliminada de la base de datos.' }, { status: 200 });
    } catch (error) {
        console.error("Error al eliminar asignatura:", error);
        return NextResponse.json({ estatus: 'error', mensaje: 'Error al intentar borrar la materia' }, { status: 500 });
    }
}