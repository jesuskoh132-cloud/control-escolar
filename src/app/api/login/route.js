import { NextResponse } from 'next/server';
import pool from '../../../lib/db';

export async function POST(request) {
    try {
        const datos = await request.json();
        const { matricula, password, rol } = datos;

        const [usuarios] = await pool.query(
            'SELECT id_usuario, nombre, rol, estatus FROM usuarios WHERE matricula = ? AND password = ? AND rol = ?',
            [matricula, password, rol]
        );


        if (usuarios.length > 0) {
            return NextResponse.json({
                estatus: 'exito',
                mensaje: 'Bienvenido al sistema',
                usuario: usuarios[0]
            }, { status: 200 });
        } else {
            return NextResponse.json({
                estatus: 'error',
                mensaje: 'Matrícula, contraseña o rol incorrectos'
            }, { status: 401 });
        }

    } catch (error) {
        console.error("Error en el login:", error);
        return NextResponse.json({
            estatus: 'error',
            mensaje: 'Hubo un problema en el servidor'
        }, { status: 500 });
    }
}